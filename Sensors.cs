using System;
using System.Runtime.InteropServices;
using System.Diagnostics;
using System.IO;
using System.IO.Pipes;using System.Collections.Generic;using System.Linq;using System.Threading.Tasks;
using System.Security.Cryptography;
using System.Windows.Forms;
class Sensors:IDisposable{
 const string Lib="nvml.dll";
 [StructLayout(LayoutKind.Sequential)]struct Util{public uint gpu,memory;}
 [DllImport(Lib),DefaultDllImportSearchPaths(DllImportSearchPath.System32)]static extern int nvmlInit_v2();
 [DllImport(Lib),DefaultDllImportSearchPaths(DllImportSearchPath.System32)]static extern int nvmlShutdown();
 [DllImport(Lib),DefaultDllImportSearchPaths(DllImportSearchPath.System32)]static extern int nvmlDeviceGetHandleByIndex_v2(uint index,out IntPtr device);
 [DllImport(Lib),DefaultDllImportSearchPaths(DllImportSearchPath.System32)]static extern int nvmlDeviceGetTemperature(IntPtr device,uint sensor,out uint temp);
 [DllImport(Lib),DefaultDllImportSearchPaths(DllImportSearchPath.System32)]static extern int nvmlDeviceGetUtilizationRates(IntPtr device,out Util util);
 [StructLayout(LayoutKind.Sequential)]struct Fan{public uint version,index,speed;}
 [StructLayout(LayoutKind.Sequential)]struct VRam{public ulong total,free,used;}
 [DllImport(Lib),DefaultDllImportSearchPaths(DllImportSearchPath.System32)]static extern int nvmlDeviceGetFanSpeed(IntPtr d,out uint v);
 [DllImport(Lib),DefaultDllImportSearchPaths(DllImportSearchPath.System32)]static extern int nvmlDeviceGetFanSpeedRPM(IntPtr d,ref Fan f);
 [DllImport(Lib),DefaultDllImportSearchPaths(DllImportSearchPath.System32)]static extern int nvmlDeviceGetClockInfo(IntPtr d,uint kind,out uint v);
 [DllImport(Lib),DefaultDllImportSearchPaths(DllImportSearchPath.System32)]static extern int nvmlDeviceGetPowerUsage(IntPtr d,out uint v);
 [DllImport(Lib),DefaultDllImportSearchPaths(DllImportSearchPath.System32)]static extern int nvmlDeviceGetMemoryInfo(IntPtr d,out VRam v);
 [DllImport(Lib),DefaultDllImportSearchPaths(DllImportSearchPath.System32)]static extern int nvmlDeviceGetEncoderUtilization(IntPtr d,out uint v,out uint interval);
 [DllImport(Lib),DefaultDllImportSearchPaths(DllImportSearchPath.System32)]static extern int nvmlDeviceGetDecoderUtilization(IntPtr d,out uint v,out uint interval);
 public readonly System.Collections.Generic.Dictionary<string,string> extra=new System.Collections.Generic.Dictionary<string,string>();
 void GpuStats(){
 uint v,t;VRam mem;
 if(nvmlDeviceGetPowerUsage(device,out v)==0)extra["GPU W"]=(v/1000.0).ToString("0.0")+" W";
 if(nvmlDeviceGetClockInfo(device,0,out v)==0)extra["GPU CLK"]=v+" MHz";
 if(nvmlDeviceGetClockInfo(device,2,out v)==0)extra["MEM CLK"]=v+" MHz";
 if(nvmlDeviceGetMemoryInfo(device,out mem)==0&&mem.total>0){extra["VRAM"]=(mem.used/1073741824.0).ToString("0.0")+" GB";extra["VRAM %"]=(mem.used*100d/mem.total).ToString("0")+"%";}
 if(nvmlDeviceGetFanSpeed(device,out v)==0)extra["GPU FAN"]=v+"%";
 if(nvmlDeviceGetEncoderUtilization(device,out v,out t)==0)extra["ENC"]=v+"%";
 if(nvmlDeviceGetDecoderUtilization(device,out v,out t)==0)extra["DEC"]=v+"%";
 for(uint i=0;i<4;i++){var f=new Fan{version=0x100000c,index=i};if(nvmlDeviceGetFanSpeedRPM(device,ref f)!=0)break;extra["GPU FAN"+(i+1)]=f.speed+" rpm";}
 }
 bool initialized;
 IntPtr device;
 long retry;
 readonly Stopwatch clock=Stopwatch.StartNew();
 public string gpu="—",gpuTemp="—",cpuTemp="—";
 public void Read(bool video,bool processor){
 extra.Clear();gpu=gpuTemp=cpuTemp="—";
 if(processor){Merge();SampleDisk();}
 if(!video||clock.ElapsedMilliseconds<retry)return;
 try{
 if(!initialized)initialized=nvmlInit_v2()==0;
 if(!initialized||(device==IntPtr.Zero&&nvmlDeviceGetHandleByIndex_v2(0,out device)!=0)){retry=clock.ElapsedMilliseconds+10000;return;}
 uint t;Util u;
 if(nvmlDeviceGetUtilizationRates(device,out u)==0&&u.gpu<=100)gpu=u.gpu+"%";
 if(nvmlDeviceGetTemperature(device,0,out t)==0&&t>0&&t<150)gpuTemp=t+"°C";
 try{GpuStats();}catch(EntryPointNotFoundException){} if(gpu=="—"&&gpuTemp=="—"){device=IntPtr.Zero;retry=clock.ElapsedMilliseconds+5000;}
 }catch{retry=clock.ElapsedMilliseconds+30000;}
 }
 NamedPipeServerStream channel;bool wanted;
 Dictionary<string,string> feed=new Dictionary<string,string>();
 long received,attempt;
 public static string Token(string kind){return File.ReadAllText(Path.Combine(Application.StartupPath,kind+".id")).Trim();}
 public static Process TaskRun(string kind){
 if(kind!="FPS"&&kind!="Hardware")throw new ArgumentException();
 string name="NKP02 Studio "+kind+" "+Token(kind).Substring(0,8);
 return Process.Start(new ProcessStartInfo(Path.Combine(Environment.SystemDirectory,"schtasks.exe"),"/Run /TN \""+name+"\""){UseShellExecute=false,CreateNoWindow=true});}
 public void Enable(bool enabled){
 wanted=enabled;
 if(!enabled){var old=channel;channel=null;if(old!=null)old.Dispose();feed.Clear();attempt=0;}
 else Merge();}
 public static string Rate(double bytes){return bytes>1048576?(bytes/1048576).ToString("0.0")+" MB/s":(bytes/1024).ToString("0")+" KB/s";}
 // Sample Windows' aggregate disk activity independently of the optional sensor helper.
 Task<string> diskRead;
 long nextDiskRead;
 string diskActivity;
 static string ReadDiskActivity(){
   try{
     using(var query=new System.Management.ManagementObjectSearcher(
       "SELECT PercentIdleTime FROM Win32_PerfFormattedData_PerfDisk_PhysicalDisk WHERE Name='_Total'"))
     using(var rows=query.Get()){
       foreach(System.Management.ManagementObject disk in rows){
         using(disk){
           if(disk["PercentIdleTime"]==null)return null;
           double idle=Convert.ToDouble(disk["PercentIdleTime"]);
           return Math.Round(Math.Max(0,Math.Min(100,100-idle)))+"%";
         }
       }
     }
   }catch(System.Management.ManagementException){}
   catch(System.Runtime.InteropServices.COMException){}
   catch(UnauthorizedAccessException){}
   return null;
 }
 void SampleDisk(){
   if(diskRead!=null&&diskRead.IsCompleted){
     diskActivity=diskRead.IsFaulted?null:diskRead.Result;
     diskRead=null;
     nextDiskRead=clock.ElapsedMilliseconds+(diskActivity==null?10000:1000);
   }
   if(diskRead==null&&clock.ElapsedMilliseconds>=nextDiskRead)
     diskRead=Task.Run((Func<string>)ReadDiskActivity);
   if(diskActivity!=null)extra["DISK %"]=diskActivity;
 }
 long prev,up,down;
 void Merge(){
 if(!wanted)return;
 if(channel==null&&clock.ElapsedMilliseconds>=attempt)Listen();
 if(clock.ElapsedMilliseconds-received<6000){
 foreach(var p in feed)extra[p.Key]=p.Value;
 if(feed.ContainsKey("CPU TEMP"))cpuTemp=feed["CPU TEMP"];
 if(feed.ContainsKey("GPU TEMP"))gpuTemp=feed["GPU TEMP"];
 if(feed.ContainsKey("GPU"))gpu=feed["GPU"];}
 try{long now=clock.ElapsedMilliseconds;
 if(now-prev>=950){
 long tx=0,rx=0;
 foreach(var nic in System.Net.NetworkInformation.NetworkInterface.GetAllNetworkInterfaces()){
 if(nic.OperationalStatus!=System.Net.NetworkInformation.OperationalStatus.Up||nic.NetworkInterfaceType==System.Net.NetworkInformation.NetworkInterfaceType.Loopback)continue;
 var stats=nic.GetIPStatistics();tx+=stats.BytesSent;rx+=stats.BytesReceived;}
 if(prev>0){upload=Rate(Math.Max(0,tx-up)*1000d/(now-prev));download=Rate(Math.Max(0,rx-down)*1000d/(now-prev));}
 up=tx;down=rx;prev=now;}
 extra["UP"]=upload;extra["DOWN"]=download;
 }catch{}}
 string upload="—",download="—";
 async void Listen(){
 NamedPipeServerStream local=null;
 attempt=clock.ElapsedMilliseconds+12000;
 try{
 var key=Token("Hardware");
 local=channel=new NamedPipeServerStream("NKP02_HW_"+key,PipeDirection.In,1,PipeTransmissionMode.Byte,PipeOptions.Asynchronous);
 var job=local.WaitForConnectionAsync();
 for(int i=0;i<3&&!job.IsCompleted&&wanted&&local==channel;i++)using(var task=TaskRun("Hardware"))await Task.WhenAny(job,Task.Delay(2700));
 if(!job.IsCompleted)return;
 await job;
 using(var reader=new StreamReader(local)){
 while(wanted&&channel==local){
 string line=await reader.ReadLineAsync();if(line==null||channel!=local)return;
 var d=new Dictionary<string,string>();
 foreach(string item in line.Split(';')){var a=item.Split('=');if(a.Length==2)d[a[0]]=a[1];}
 feed=d;received=clock.ElapsedMilliseconds;
 }}}
 catch{}finally{if(local!=null)local.Dispose();if(local==channel)channel=null;}}
 public void Dispose(){Enable(false);if(initialized)try{nvmlShutdown();}catch{}initialized=false;}
}
