using System;
using System.IO;
using System.Collections.Generic;
using System.IO.Compression;
using System.Drawing;
using System.Diagnostics;
using System.Linq;
using System.Net;
using System.Security.Cryptography;
using System.Security.Principal;
using System.Windows.Forms;
using System.Threading.Tasks;
using Microsoft.Win32;
using P=System.IO.Path;
class Setup{
 static string home=Integration.Home,sid=Integration.Sid;
 static Action<int> downloadProgress;
 static string Hex(byte[] bytes){return BitConverter.ToString(SHA256.Create().ComputeHash(bytes)).Replace("-","");}
 static string Id(string kind){return Integration.Id(kind);}
 static byte[] Fetch(string file,string path,string hash){
 string local=P.Combine(Application.StartupPath,file);
 byte[] data=null;
 if(File.Exists(local))data=File.ReadAllBytes(local);
 else {
  var req=(HttpWebRequest)WebRequest.Create("https://github.com/"+path);
  req.UserAgent="NKP02-Studio";
  using(var response=req.GetResponse())
  using(var stream=response.GetResponseStream())
  using(var buffer=new MemoryStream()){
   byte[] chunk=new byte[131072];
   int n,last=0;
   while((n=stream.Read(chunk,0,chunk.Length))>0){
    buffer.Write(chunk,0,n);
    if(downloadProgress!=null&&response.ContentLength>0){
     int progress=(int)(100*buffer.Length/response.ContentLength);
     if(progress>last){downloadProgress(progress);last=progress;}
    }
   }
   data=buffer.ToArray();
  }
 }
 if(Hex(data)!=hash)throw new Exception(file+" 파일 검증 실패");
 return data;}
 static void Extract(Stream s,string dir,Func<string,string> choose){
 Directory.CreateDirectory(dir);
 using(var zip=new ZipArchive(s,ZipArchiveMode.Read))foreach(var e in zip.Entries){
 string name=choose(e.FullName.Replace('\\','/'));
 if(string.IsNullOrEmpty(name))continue;
 string file=P.Combine(dir,name);
 Directory.CreateDirectory(P.GetDirectoryName(file));e.ExtractToFile(file,true);}}
 static void Bundle(string dir,string prefix){
 Extract(typeof(Setup).Assembly.GetManifestResourceStream("payload"),dir,x=>x.StartsWith(prefix)&&!x.EndsWith("/")?x.Substring(prefix.Length):null);}
 static int Run(string file,string args,bool elevate=false){
 using(var p=Process.Start(new ProcessStartInfo(file,args){WorkingDirectory=P.GetDirectoryName(file),UseShellExecute=true,Verb=elevate?"runas":"open",WindowStyle=ProcessWindowStyle.Hidden})){p.WaitForExit();return p.ExitCode;}}
 static void Register(string kind,string exe){
 dynamic svc=Activator.CreateInstance(Type.GetTypeFromProgID("Schedule.Service"));svc.Connect();dynamic folder=svc.GetFolder(@"\");dynamic task=svc.NewTask(0);
 task.Principal.UserId=sid;task.Principal.LogonType=3;task.Principal.RunLevel=1;
 task.Settings.ExecutionTimeLimit="PT0S";task.Settings.DisallowStartIfOnBatteries=false;task.Settings.StopIfGoingOnBatteries=false;task.Settings.MultipleInstances=2;task.Settings.AllowDemandStart=true;
 dynamic action=task.Actions.Create(0);action.WorkingDirectory=P.GetDirectoryName(exe);action.Path=exe;action.Arguments=Id(kind);
 folder.RegisterTaskDefinition(Integration.TaskName(kind),task,6,sid,null,3,"D:P(A;;FA;;;SY)(A;;FA;;;BA)(A;;GRGX;;;"+sid+")");}
 static bool ToolsPresent(){
  try{
   using(var pawn=Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Services\PawnIO"))
    if(pawn==null)return false;
   dynamic svc=Activator.CreateInstance(Type.GetTypeFromProgID("Schedule.Service"));
   svc.Connect();
   dynamic root=svc.GetFolder(@"\");
   foreach(var kind in new[]{"FPS","Hardware"}){
    dynamic task=root.GetTask(Integration.TaskName(kind));
    dynamic action=task.Definition.Actions[1];
    string exe=action.Path;
    if(!task.Enabled || (string)action.Arguments!=Id(kind) || !File.Exists(exe) ||
       FileVersionInfo.GetVersionInfo(exe).ProductVersion!=StudioVersion.Number)return false;
   }
   return true;
  }catch(Exception){return false;}
 }
 static void CleanOldTools(string parent,string keep){
  if(!Directory.Exists(parent)||(File.GetAttributes(parent)&FileAttributes.ReparsePoint)!=0)return;
  foreach(var sub in Directory.GetDirectories(parent)){
   if(String.Equals(sub,keep,StringComparison.OrdinalIgnoreCase))continue;
   Guid id;
   if(!Guid.TryParseExact(P.GetFileName(sub),"N",out id))continue;
   if((File.GetAttributes(sub)&FileAttributes.ReparsePoint)!=0)continue;
   CleanupStage(sub);
  }
 }
 static void Admin(bool sensors,bool display){
 if(display){
  using(var query=new System.Management.ManagementObjectSearcher("SELECT Name FROM Win32_PnPEntity WHERE Name='Virtual Display Driver' AND ConfigManagerErrorCode=0"))
  using(var devices=query.Get())if(devices.Count>0)display=false;
 }
 if(sensors&&ToolsPresent())sensors=false;
 if(!sensors&&!display)return;

 string parent=P.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),"NKP02 Studio");
 string dir=P.Combine(parent,Guid.NewGuid().ToString("N"));
 bool registered=false;
 try{
 Bundle(dir,"tools/");
 if(sensors){
 string hw=P.Combine(dir,"hw");
 Extract(new MemoryStream(Fetch("Hardware.zip","LibreHardwareMonitor/LibreHardwareMonitor/releases/download/v0.9.6/LibreHardwareMonitor.zip","086D9F1B5A99E643EDC2CFAAAC16051685B551E4C5AC0B32A57C58C0E529C001")),hw,x=>x=="LibreHardwareMonitor.exe.config"?"Hardware.exe.config":x.EndsWith(".dll")&&!x.Contains("/")?x:null);
 if(!File.Exists(P.Combine(hw,"LibreHardwareMonitorLib.dll")))throw new Exception("센서 라이브러리 설치 실패");
 if(Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Services\PawnIO")==null){
 string file=P.Combine(dir,"PawnIO_setup.exe");
 File.WriteAllBytes(file,Fetch("PawnIO_setup.exe","namazso/PawnIO.Setup/releases/download/2.2.0/PawnIO_setup.exe","1F519A22E47187F70A1379A48CA604981C4FCF694F4E65B734AAA74A9FBA3032"));
 int result=Run(file,"-install -silent");if(result!=0&&result!=3010)throw new Exception("PawnIO 설치 코드 "+result);}
 Register("Hardware",P.Combine(hw,"Hardware.exe"));Register("FPS",P.Combine(dir,"FpsBridge.exe"));
 registered=true;
 CleanOldTools(parent,dir);}
 if(display){

 Extract(new MemoryStream(Fetch("vdd.zip","VirtualDrivers/Virtual-Display-Driver/releases/download/26.12.3/VirtualDisplayDriver-x64.Driver.Only.zip","9238068C6288E05445381E7BFB111D71E1A554D44F5F9293D5156D181C83C066")),P.Combine(dir,"driver"),x=>P.GetFileName(x).StartsWith("MttVDD.")?P.GetFileName(x):null);
 int result=Run(P.Combine(dir,"InstallDisplay.exe"),"");
 if(result==3010)MessageBox.Show("확장 화면을 사용하려면 다시 시작하세요.");
 else if(result!=0)throw new Exception(result==10?"기존 가상 디스플레이 설정이 남아 있습니다. 장치 관리자에서 드라이버 상태를 확인하세요.":"가상 모니터 설치 코드 "+result);}
 }finally{if(!registered)CleanupStage(dir);}}
 static void CleanupStage(string folder){
  try{if(Directory.Exists(folder))Directory.Delete(folder,true);}
  catch(IOException ex){Debug.WriteLine(ex);}
  catch(UnauthorizedAccessException ex){Debug.WriteLine(ex);}
 }
 static void ReplaceAppFiles(string stage){
  var backup=stage+".backup";
  var replaced=new List<string>();
  try{
   foreach(var file in Directory.GetFiles(stage,"*",SearchOption.AllDirectories)){
    var relative=file.Substring(stage.Length+1);
    var target=P.Combine(home,relative);
    Directory.CreateDirectory(P.GetDirectoryName(target));
    if(File.Exists(target)){
     var original=P.Combine(backup,relative);
     Directory.CreateDirectory(P.GetDirectoryName(original));
     File.Replace(file,target,original);
    }else File.Move(file,target);
    replaced.Add(relative);
   }
  }catch{
   replaced.Reverse();
   foreach(var relative in replaced){
    var target=P.Combine(home,relative);
    var original=P.Combine(backup,relative);
    if(File.Exists(original))File.Replace(original,target,null);
    else File.Delete(target);
   }
   throw;
  }
  CleanupStage(backup);
 }

 static int ApplyUpdate(int pid,bool tray){
  var exe=P.Combine(home,"Studio.exe");
  Process previous;
  try{previous=Process.GetProcessById(pid);}
  catch(ArgumentException){previous=null;}
  using(previous){
   if(previous!=null&&!previous.WaitForExit(30000))
    throw new IOException("Studio 종료 대기 시간이 초과되었습니다.");
  }
  int result=0;
  using(var gate=new System.Threading.Mutex(false,@"Local\NKP02StudioPanel")){
   try{
    if(!gate.WaitOne(10000))throw new IOException("Studio가 실행 중입니다.");
   }catch(System.Threading.AbandonedMutexException){}
   try{
    var current=FileVersionInfo.GetVersionInfo(exe);
    if(new Version(current.ProductVersion)>=new Version(StudioVersion.Number))
     throw new InvalidDataException("이미 최신 버전입니다.");
    var stage=P.Combine(home,"stage-"+Guid.NewGuid().ToString("N"));
    try{
     Bundle(stage,"app/");
     var next=FileVersionInfo.GetVersionInfo(P.Combine(stage,"Studio.exe"));
     if(next.ProductVersion!=StudioVersion.Number)throw new InvalidDataException("Studio 버전이 일치하지 않습니다.");
     ReplaceAppFiles(stage);
     Integration.Register(false);
    }finally{
     CleanupStage(stage);
    }
   }catch(Exception ex){
    result=1;
    MessageBox.Show("업데이트를 완료하지 못했습니다.\n"+ex.Message,"NKP02 Studio");
   }finally{gate.ReleaseMutex();}
  }
  Process.Start(new ProcessStartInfo(exe,tray?"--tray 0":""){WorkingDirectory=home});
  return result;
 }
 static bool WebView2Present(){
  const string id="{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}";
  return Registry.GetValue(@"HKEY_LOCAL_MACHINE\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\"+id,"pv",null)!=null
   || Registry.GetValue(@"HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\EdgeUpdate\Clients\"+id,"pv",null)!=null
   || Registry.GetValue(@"HKEY_CURRENT_USER\SOFTWARE\Microsoft\EdgeUpdate\Clients\"+id,"pv",null)!=null;
 }
 static void EnsureWebView2(Action<int,string> status){
  if(WebView2Present())return;
  status(3,"WebView2 런타임 설치 중");
  string file=P.Combine(P.GetTempPath(),"NKP02-WebView2-"+Guid.NewGuid().ToString("N")+".exe");
  try{
   var req=(HttpWebRequest)WebRequest.Create("https://go.microsoft.com/fwlink/p/?LinkId=2124703");
   req.UserAgent="NKP02-Studio";
   using(var response=req.GetResponse())
   using(var stream=response.GetResponseStream())
   using(var output=File.Create(file))
    stream.CopyTo(output);
   int code=Run(file,"/silent /install",true);
   if((code!=0&&code!=3010)||!WebView2Present())
    throw new InvalidOperationException("WebView2 런타임 설치에 실패했습니다 (코드 "+code+").");
  }finally{
   try{if(File.Exists(file))File.Delete(file);}catch{}
  }
 }
 static void Install(Action<int,string> status){
 using(var pawn=Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Services\PawnIO"))
  if(pawn!=null && Convert.ToInt32(pawn.GetValue("DeleteFlag",0))==1)
   throw new InvalidOperationException("PawnIO 제거가 보류 중입니다. Windows를 다시 시작한 뒤 설치하세요.");
 EnsureWebView2(status);
  Integration.WithStudioClosed(delegate {
   status(6,"Studio 설치 중");
   string stage=P.Combine(home,"stage-"+Guid.NewGuid().ToString("N"));
   try {
    Bundle(stage,"app/");
    status(22,"설치 파일 준비 중");
    downloadProgress=p=>status(22+p*38/100,"설치 파일 준비 중");
    try {
     Extract(new MemoryStream(Fetch("ffmpeg.zip","GyanD/codexffmpeg/releases/download/9.1/ffmpeg-9.1-essentials_build.zip","B9BBBB3ACECE000CBEEC994F856649354E52C773807841E78908374B24D658FD")),stage,x=>x.EndsWith("/bin/ffmpeg.exe")?"ffmpeg.exe":null);
    } finally {downloadProgress=null;}
    if(!File.Exists(P.Combine(stage,"ffmpeg.exe")))throw new Exception("영상 재생 파일 준비에 실패했습니다.");
    status(65,"Windows 설치 진행 중");
    int result=Run(Application.ExecutablePath,"--admin "+sid+" 1 1",true);
    if(result!=0)throw new Exception("Windows 설치 단계를 완료하지 못했습니다. 승인 및 인터넷 연결을 확인하세요.");
    foreach(var k in new[]{"Hardware","FPS"})File.WriteAllText(P.Combine(stage,k+".id"),Id(k));
    status(88,"프로그램 파일 적용 중");
    ReplaceAppFiles(stage);
    status(96,"바로가기 만드는 중");
    Integration.Register(true);
   }finally {CleanupStage(stage);}
  });
 }
 [STAThread]static int Main(string[] args){
 ServicePointManager.SecurityProtocol=SecurityProtocolType.Tls12;
 Application.EnableVisualStyles();
 try{
 if(args.Length==4&&args[0]=="--admin"){if(args[1]!=sid)return 4;Admin(args[2]=="1",args[3]=="1");return 0;}
 if(args.Length==3&&args[0]=="--apply-update"&&(args[2]=="tray"||args[2]=="window"))
  return ApplyUpdate(int.Parse(args[1]),args[2]=="tray");
 if(args.SequenceEqual(new[]{"--update"})){
  Integration.WithStudioClosed(delegate{
   string stage=P.Combine(home,"stage-"+Guid.NewGuid().ToString("N"));
   try{Bundle(stage,"app/");ReplaceAppFiles(stage);Integration.Register(false);}
   finally{CleanupStage(stage);}
  });
  return 0;
 }
 if(args.SequenceEqual(new[]{"--install"})){Install((p,msg)=>{});return 0;}
 using(var form=new SetupWindow(Install)){
  Application.Run(form);
  return form.Result;
 }
 }catch(Exception e){if(args.Contains("--install")||args.Contains("--update"))File.WriteAllText(P.Combine(Application.StartupPath,"failure.log"),e.ToString());else MessageBox.Show(e.Message,"NKP02 Studio");return 1;}}
}
