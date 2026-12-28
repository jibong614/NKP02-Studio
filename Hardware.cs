using System;
using System.IO;
using System.IO.Pipes;
using System.Threading;
using System.Linq;
using System.Collections.Generic;
using System.Globalization;
using LibreHardwareMonitor.Hardware;
class Hardware{
 static Dictionary<string,string> metrics=new Dictionary<string,string>();
 static double cpuMax;
 static void Add(string key,double v,string unit,string fmt="0"){
 if(!metrics.ContainsKey(key)&&!double.IsNaN(v)&&!double.IsInfinity(v))metrics[key]=v.ToString(fmt,CultureInfo.InvariantCulture)+unit;}
 static void Read(IHardware h){
 try{
 h.Update();
 string type=h.HardwareType.ToString();
 foreach(var s in h.Sensors){
 if(!s.Value.HasValue)continue;
 double v=s.Value.Value;string n=s.Name.ToLowerInvariant(),k=s.SensorType.ToString();
 if(type=="Cpu"){
 if(k=="Temperature"&&v>0&&v<140){
 if(n.Contains("tctl")||n=="cpu package")Add("CPU TEMP",v,"°C");
 if(n.Contains("ccd1"))Add("CCD",v,"°C");
 if(n.Contains("core"))cpuMax=Math.Max(cpuMax,v);}
 if(k=="Power"&&n.Contains("package"))Add("CPU W",v," W","0.0");
 if(k=="Clock"&&n.Contains("average"))Add(n.Contains("effective")?"CPU EFF":"CPU CLK",v," MHz");
 if(k=="Voltage"&&n.Contains("core"))Add("CPU VID",v," V","0.000");}
 if(type=="SuperIO"||type=="Motherboard"){
 if(k=="Fan"){
 string id=n.Contains("cpu")?"CPU FAN":n.Contains("pump")?"PUMP":"SYS "+new string(n.Where(char.IsDigit).ToArray());
 if(v>0||id=="CPU FAN")Add(id,v," rpm");}
 if(k=="Voltage"&&n=="vcore")Add("VCORE",v," V","0.000");
 if(k=="Voltage"&&(n=="+12v"||n=="+5v"||n=="cmos battery"))Add(n=="cmos battery"?"CMOS":s.Name,v," V","0.00");
 if(k=="Temperature"&&v>0&&v<130){
 if(n=="cpu")Add("SOCKET",v,"°C");
 if(n=="system"||n=="motherboard")Add("BOARD",v,"°C");
 if(n.Contains("vrm"))Add("VRM",v,"°C");
 if(n=="pch")Add("PCH",v,"°C");}}
 if(type=="GpuNvidia"||type=="GpuAmd"){
 if(k=="Voltage"&&n.Contains("core"))Add("GPU V",v," V","0.000");
 if(k=="Temperature"&&n.Contains("hot spot"))Add("HOTSPOT",v,"°C");
 if(k=="Temperature"&&n.Contains("memory"))Add("VRAM T",v,"°C");
 if(k=="Temperature"&&n=="gpu core")Add("GPU TEMP",v,"°C");
 if(k=="Load"&&n=="gpu core")Add("GPU",v,"%");
 if(k=="Clock"&&n=="gpu core")Add("GPU CLK",v," MHz");
 if(k=="Power"&&n.Contains("package"))Add("GPU W",v," W","0.0");
 if(k=="Fan"&&n.Contains("fan"))Add("GPU FAN"+(n.Contains("2")?"2":"1"),v," rpm");}
 if(type=="Storage"){
 if(k=="Temperature"&&(n.Contains("composite")||n=="temperature"))Add("DISK T",v,"°C");
 if(k=="Level"&&n=="life")Add("LIFE",v,"%");}
 }
 foreach(var sub in h.SubHardware)Read(sub);
 }catch{}}
 static int Main(string[] args){
 Guid id;if(args.Length!=1||!Guid.TryParseExact(args[0],"N",out id))return 1;
 try{using(var pipe=new NamedPipeClientStream(".","NKP02_HW_"+id.ToString("N"),PipeDirection.Out,PipeOptions.None,System.Security.Principal.TokenImpersonationLevel.Anonymous)){
 pipe.Connect(5000);
 using(var w=new StreamWriter(pipe){AutoFlush=true}){
 var c=new Computer{IsCpuEnabled=true,IsMotherboardEnabled=true,IsGpuEnabled=true,IsStorageEnabled=true};
 try{c.Open();
 while(true){
 metrics.Clear();cpuMax=0;
 foreach(var h in c.Hardware.OrderByDescending(z=>z.HardwareType==HardwareType.GpuNvidia))Read(h);
 if(cpuMax>0)Add("CPU TEMP",cpuMax,"°C");
 w.WriteLine(string.Join(";",metrics.Select(k=>k.Key+"="+k.Value)));Thread.Sleep(1200);}
 }finally{c.Close();}}}
 }catch{return 2;}}
}
