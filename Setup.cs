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
 static string home=P.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"NKP02 Studio"),sid=WindowsIdentity.GetCurrent().User.Value;
 static string Hex(byte[] bytes){return BitConverter.ToString(SHA256.Create().ComputeHash(bytes)).Replace("-","");}
 static string Id(string kind){return Hex(System.Text.Encoding.UTF8.GetBytes(sid+" NKP02 Studio "+kind)).Substring(0,32).ToLowerInvariant();}
 static byte[] Fetch(string file,string path,string hash){
 string local=P.Combine(Application.StartupPath,file);
 byte[] data=null;
 if(File.Exists(local))data=File.ReadAllBytes(local);
 else using(var wc=new WebClient()){wc.Headers["User-Agent"]="NKP02-Studio";data=wc.DownloadData("https://github.com/"+path);}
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
 folder.RegisterTaskDefinition("NKP02 Studio "+kind+" "+Id(kind).Substring(0,8),task,6,sid,null,3,"D:P(A;;FA;;;SY)(A;;FA;;;BA)(A;;GRGX;;;"+sid+")");}
 static void Admin(bool sensors,bool display){
 string dir=P.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),"NKP02 Studio",Guid.NewGuid().ToString("N"));
 Bundle(dir,"tools/");
 if(sensors){
 string hw=P.Combine(dir,"hw");
 Extract(new MemoryStream(Fetch("Hardware.zip","LibreHardwareMonitor/LibreHardwareMonitor/releases/download/v0.9.6/LibreHardwareMonitor.zip","086D9F1B5A99E643EDC2CFAAAC16051685B551E4C5AC0B32A57C58C0E529C001")),hw,x=>x=="LibreHardwareMonitor.exe.config"?"Hardware.exe.config":x.EndsWith(".dll")&&!x.Contains("/")?x:null);
 if(!File.Exists(P.Combine(hw,"LibreHardwareMonitorLib.dll")))throw new Exception("센서 라이브러리 설치 실패");
 if(Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Services\PawnIO")==null){
 string file=P.Combine(dir,"PawnIO_setup.exe");
 File.WriteAllBytes(file,Fetch("PawnIO_setup.exe","namazso/PawnIO.Setup/releases/download/2.2.0/PawnIO_setup.exe","1F519A22E47187F70A1379A48CA604981C4FCF694F4E65B734AAA74A9FBA3032"));
 int result=Run(file,"-install -silent");if(result!=0)throw new Exception("PawnIO 설치 코드 "+result);}
 Register("Hardware",P.Combine(hw,"Hardware.exe"));Register("FPS",P.Combine(dir,"FpsBridge.exe"));}
 if(display){
 Extract(new MemoryStream(Fetch("vdd.zip","VirtualDrivers/Virtual-Display-Driver/releases/download/26.12.3/VirtualDisplayDriver-x64.Driver.Only.zip","9238068C6288E05445381E7BFB111D71E1A554D44F5F9293D5156D181C83C066")),P.Combine(dir,"driver"),x=>P.GetFileName(x).StartsWith("MttVDD.")?P.GetFileName(x):null);
 int result=Run(P.Combine(dir,"InstallDisplay.exe"),"");
 if(result==3010)MessageBox.Show("확장 화면을 사용하려면 다시 시작하세요.");
 else if(result!=0)throw new Exception(result==10?"기존 가상 디스플레이 또는 설정 폴더가 있어 설치를 건너뛰었습니다.":"가상 모니터 설치 코드 "+result);}}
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
 static void Install(bool startup,bool sensors,bool display,bool video,Action<string> status){
 System.Threading.Mutex mutex;
 if(System.Threading.Mutex.TryOpenExisting(@"Local\NKP02StudioPanel",out mutex)){mutex.Dispose();throw new Exception("트레이에서 NKP02 Studio를 종료한 후 다시 시도하세요.");}
 status("프로그램 파일 준비 중…");
 string stage=P.Combine(home,"stage-"+Guid.NewGuid().ToString("N"));
 Bundle(stage,"app/");
 if(video){
 status("영상 재생기 준비 중  ·  FFmpeg 약 120 MB");
 Extract(new MemoryStream(Fetch("ffmpeg.zip","GyanD/codexffmpeg/releases/download/9.1/ffmpeg-9.1-essentials_build.zip","B9BBBB3ACECE000CBEEC994F856649354E52C773807841E78908374B24D658FD")),stage,x=>x.EndsWith("/bin/ffmpeg.exe")?"ffmpeg.exe":null);
 if(!File.Exists(P.Combine(stage,"ffmpeg.exe")))throw new Exception("FFmpeg 설치 실패");}
 if(sensors||display){
 status("Windows 승인 대기 및 선택 구성 요소 설치 중…");
 if(Run(Application.ExecutablePath,"--admin "+sid+" "+(sensors?"1":"0")+" "+(display?"1":"0"),true)!=0)throw new Exception("선택 구성 요소 설치를 확인하세요.");
 if(sensors)foreach(var k in new[]{"Hardware","FPS"})File.WriteAllText(P.Combine(stage,k+".id"),Id(k));}
 status("바로가기와 시작 설정 적용 중…");
 foreach(var file in Directory.GetFiles(stage,"*",SearchOption.AllDirectories)){
 var target=P.Combine(home,file.Substring(stage.Length+1));Directory.CreateDirectory(P.GetDirectoryName(target));
 if(File.Exists(target))File.Replace(file,target,null);else File.Move(file,target);}
 Directory.Delete(stage,true);
 // Retire the old cutout assets after the new photographs are installed.
 foreach(var name in new[]{"kitty","dog","fox","tiger","panda","parrot"}){
  File.Delete(P.Combine(home,"ui","scenery",name+"-bg.jpg"));
  File.Delete(P.Combine(home,"ui","scenery",name+"-mask.png"));
 }
 // Remove only the Studio assets replaced by the four scenery themes.
 File.Delete(P.Combine(home,"ui","official.js"));
 foreach(var name in new[]{"AutumnLeaves","Medical","Reflection","Seascape"}){
  var folder=P.Combine(home,"ui","official",name);
  if(!Directory.Exists(folder))continue;
  var files=name=="Reflection"
   ?new[]{"back.png","2.png","3.png","6.png","7.png","8.png","9.png","10.png","11.png","12.png"}
   :new[]{"back.png","data.png","decoration.png"};
  foreach(var file in files)File.Delete(P.Combine(folder,file));
  if(!Directory.EnumerateFileSystemEntries(folder).Any())Directory.Delete(folder);
 }
 var oldThemes=P.Combine(home,"ui","official");
 if(Directory.Exists(oldThemes)&&!Directory.EnumerateFileSystemEntries(oldThemes).Any())Directory.Delete(oldThemes);
 string exe=P.Combine(home,"Studio.exe");
 dynamic shell=Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
 foreach(var place in new[]{Environment.SpecialFolder.DesktopDirectory,Environment.SpecialFolder.Programs}){
 dynamic link=shell.CreateShortcut(P.Combine(Environment.GetFolderPath(place),"NKP02 Studio.lnk"));
 link.TargetPath=exe;link.WorkingDirectory=home;link.Arguments="";link.IconLocation=exe+",0";link.Save();}
 using(var key=Registry.CurrentUser.CreateSubKey(@"Software\Microsoft\Windows\CurrentVersion\Run")){
 if(startup){string previous=key.GetValue("NKP02 Studio","").ToString();int seconds;int.TryParse(previous.Split(' ').Last(),out seconds);key.SetValue("NKP02 Studio","\""+exe+"\" --tray "+Math.Min(120,Math.Max(0,seconds)));}else key.DeleteValue("NKP02 Studio",false);}
 }
 [STAThread]static int Main(string[] args){
 ServicePointManager.SecurityProtocol=SecurityProtocolType.Tls12;
 Application.EnableVisualStyles();
 try{
 if(args.Length==4&&args[0]=="--admin"){if(args[1]!=sid)return 4;Admin(args[2]=="1",args[3]=="1");return 0;}
 if(args.Length==3&&args[0]=="--apply-update"&&(args[2]=="tray"||args[2]=="window"))
  return ApplyUpdate(int.Parse(args[1]),args[2]=="tray");
 if(args.SequenceEqual(new[]{"--update"})){
  bool startup=Registry.GetValue(@"HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Run","NKP02 Studio",null)!=null;
  Install(startup,false,false,false,x=>{});
  return 0;
 }
 if(args.SequenceEqual(new[]{"--install"})){Install(true,true,false,true,x=>{});return 0;}
 const string client=@"SOFTWARE\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}";
 if(Registry.GetValue(@"HKEY_LOCAL_MACHINE\SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}","pv",null)==null&&Registry.GetValue(@"HKEY_CURRENT_USER\"+client,"pv",null)==null){
 if(MessageBox.Show("WebView2 런타임이 감지되지 않았습니다. Microsoft 다운로드 페이지를 여시겠어요? 설치 후 Studio 설치를 다시 실행하세요.","NKP02 Studio",MessageBoxButtons.YesNo)==DialogResult.Yes){Process.Start("https://developer.microsoft.com/microsoft-edge/webview2/");return 2;}}
 var form=new Form{Text="NKP02 Studio "+StudioVersion.Label+"  ·  설치 및 업데이트",StartPosition=FormStartPosition.CenterScreen,FormBorderStyle=FormBorderStyle.FixedDialog,MaximizeBox=false,ClientSize=new Size(510,400),BackColor=Color.FromArgb(19,26,38),ForeColor=Color.White,Font=new Font("Malgun Gothic",10)};
 var caption=new Label{Text="NKP02   /   STUDIO   "+StudioVersion.Label,Font=new Font("Segoe UI",19,FontStyle.Bold),ForeColor=Color.Aquamarine,Bounds=new Rectangle(28,20,450,45)};
 var sub=new Label{Text="Windows x64   ·   인터넷 및 WebView2 필요   ·   기존 설정 유지",Bounds=new Rectangle(30,73,460,32)};
 var status=new Label{Text="선택한 드라이버와 센서 설치 시 관리자 승인이 필요합니다.",Bounds=new Rectangle(30,272,460,45)};
 var go=new Button{Text="설치하고 시작",BackColor=Color.Aquamarine,ForeColor=Color.Black,FlatStyle=FlatStyle.Flat,Bounds=new Rectangle(30,325,450,48)};
 form.Controls.AddRange(new Control[]{caption,sub,status,go});
 bool startDefault=!File.Exists(P.Combine(home,"Studio.exe"))||Registry.GetValue(@"HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Run","NKP02 Studio",null)!=null;
 var options=new[]{"로그인하면 트레이에서 자동 시작","온도 · 팬 · FPS   /   PawnIO 및 측정 작업","내 동영상 재생   /   FFmpeg","확장 모니터 드라이버 추가   /   신규 설치 전용"}.Select((x,i)=>new CheckBox{Text=x,Checked=i==0?startDefault:i<3,Bounds=new Rectangle(30,110+i*39,455,36)}).ToArray();
 form.Controls.AddRange(options);
 form.FormClosing+=(s,e)=>{if(!go.Enabled)e.Cancel=true;};
 go.Click+=async(s,e)=>{
 var a=options.Select(c=>c.Checked).ToArray();go.Enabled=false;foreach(var c in options)c.Enabled=false;
 try{await Task.Run(()=>Install(a[0],a[1],a[3],a[2],msg=>form.Invoke(new Action(()=>status.Text=msg))));
 Process.Start(P.Combine(home,"Studio.exe"));go.Enabled=true;form.Close();}
 catch(Exception err){status.Text=err.Message;go.Enabled=true;foreach(var c in options)c.Enabled=true;}};
 using(var icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath)){
     if(icon!=null)form.Icon=icon;
     Application.Run(form);
 }
 return 0;
 }catch(Exception e){if(args.Contains("--install")||args.Contains("--update"))File.WriteAllText(P.Combine(Application.StartupPath,"failure.log"),e.ToString());else MessageBox.Show(e.Message,"NKP02 Studio");return 1;}}
}
