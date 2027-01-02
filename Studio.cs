using System;
using System.IO;
using System.Linq;
using System.Drawing;
using System.Diagnostics;
using System.Management;
using System.Windows.Forms;
using System.Runtime.InteropServices;
using System.Threading.Tasks;
using Microsoft.Win32;
using System.Collections.Generic;
partial class App {
 Bitmap scene;bool solid,hideHud;int light=100;bool blackout,compat,lockAutoOff,sessionLocked,systemSuspended;  DateTime sentAt,slowUntil,congestedUntil;
 bool EffectiveBlackout{get{return blackout||(lockAutoOff&&(sessionLocked||systemSuspended));}}
 Music music=new Music();bool reading;string lastSong;
 [StructLayout(LayoutKind.Sequential)]struct InputTime{public uint cbSize, time;}
 [DllImport("user32.dll")]static extern bool GetLastInputInfo(ref InputTime t);
 [DllImport("user32.dll")]static extern IntPtr GetForegroundWindow();
 [DllImport("user32.dll")]static extern uint GetWindowThreadProcessId(IntPtr h,out int pid);
 void Watch(){
 if(panel!=null&&EffectiveBlackout&&!System.IO.Ports.SerialPort.GetPortNames().Contains(panel.port.PortName))Stop();
 var t=new InputTime{cbSize=8};GetLastInputInfo(ref t);
 string app="";int id;GetWindowThreadProcessId(GetForegroundWindow(),out id);
 try{using(var p=Process.GetProcessById(id))app=p.ProcessName;}catch{}
 Post("watch|"+((uint)Environment.TickCount-t.time)/1000+"|"+app.Replace("|","")+"|"+(sentAt==default(DateTime)?"—":sentAt.ToString("HH:mm:ss"))+"|"+(panel!=null?"1":"0")+"|"+(wantsSend?"1":"0"));
 Pace();
 }
 void Pace(){
  var now=DateTime.UtcNow;
  bool throttled=(compat&&slowUntil>now)||congestedUntil>now;
  timer.Interval=Math.Max(20,1000/Math.Max(1,EffectiveBlackout?2:(throttled?Math.Min(fps,12):fps)));
 }
 string temperatureWarning="";
 void DrawTemperatureWarning(Graphics g,Size size){
     if(String.IsNullOrEmpty(temperatureWarning))return;
     using(var font=new Font("Segoe UI",28,FontStyle.Bold,GraphicsUnit.Pixel))
     using(var text=new SolidBrush(Color.White))
     using(var background=new SolidBrush(Color.FromArgb(240,172,42,48))){
         string label=StudioLanguage.Text("온도 경고","Temperature alert","温度警告","温度警报")+"  "+temperatureWarning;
         int width=Math.Min(size.Width-16,(int)g.MeasureString(label,font).Width+30);
         var box=new Rectangle((size.Width-width)/2,8,width,50);
         g.FillRectangle(background,box);
         using(var format=new StringFormat{Alignment=StringAlignment.Center,LineAlignment=StringAlignment.Center})
             g.DrawString(label,font,text,box,format);
     }
 }
 void Compose(Bitmap frame){
 using(var g=Graphics.FromImage(frame)){
 if(EffectiveBlackout){g.Clear(Color.Black);return;}
 DrawTemperatureWarning(g,frame.Size);
 
 if(light<100&&(panel==null||!panel.HasBacklight))using(var b=new SolidBrush(Color.FromArgb(255*(100-light)/100,0,0,0)))g.FillRectangle(b,0,0,frame.Width,frame.Height);
 }}
 int sidePercent;
 Bitmap sidePanel;
 void SetSidePanel(string[] args){
     int ratio=Math.Max(0,Math.Min(60,int.Parse(args[1])));
     var next=ratio>0?ReadLayer(args[2]):null;
     if(sidePanel!=null)sidePanel.Dispose();
     sidePanel=next;
     sidePercent=next==null?0:ratio;
 }
 Rectangle SourceBounds(Size size){
     if(sidePanel==null)return new Rectangle(Point.Empty,size);
     return size.Width>size.Height
         ?new Rectangle(0,0,size.Width*(100-sidePercent)/100,size.Height)
         :new Rectangle(0,0,size.Width,size.Height*(100-sidePercent)/100);
 }
 void DrawSidePanel(Bitmap frame){
     if(sidePanel==null||EffectiveBlackout)return;
     var main=SourceBounds(frame.Size);
     var target=frame.Width>frame.Height
         ?new Rectangle(main.Right,0,frame.Width-main.Right,frame.Height)
         :new Rectangle(0,main.Bottom,frame.Width,frame.Height-main.Bottom);
     using(var g=Graphics.FromImage(frame)){
         g.DrawImage(sidePanel,target);
         using(var line=new Pen(Color.FromArgb(80,240,255,255),2)){
             if(frame.Width>frame.Height)g.DrawLine(line,target.Left,0,target.Left,frame.Height);
             else g.DrawLine(line,0,target.Top,frame.Width,target.Top);
         }
     }
 }
 Bitmap ReadLayer(string data){
     if(data.Length>6000000)throw new Exception("이미지 크기를 줄여주세요.");
     using(var ms=new MemoryStream(Convert.FromBase64String(data)))
     using(var img=Image.FromStream(ms)){
         if(img.Width>1920||img.Height>1920)throw new Exception("이미지 크기를 확인하세요.");
         return new Bitmap(img);
     }
 }
 void SetScene(string data,bool opaque,bool hide){
 Bitmap next=null;
 if(data.Length>0){
 if(data.Length>6000000)throw new Exception("테마 이미지 크기를 줄여주세요.");
 using(var ms=new MemoryStream(Convert.FromBase64String(data)))
 using(var img=Image.FromStream(ms)){
 if(!(img.Width==1920&&img.Height==462||img.Height==1920&&img.Width==462))return;
 next=new Bitmap(img);}}
 if(scene!=null)scene.Dispose();scene=next;solid=opaque;hideHud=hide;}
 async void ReadSong(){
 if(reading)return;reading=true;
 try{string msg=await music.Read();if(msg!=lastSong){lastSong=msg;Post(msg);}}
 catch{if(lastSong!="music|||"){Post("music|||");lastSong="music|||";}}finally{reading=false;}}
 const string RunKey=@"Software\Microsoft\Windows\CurrentVersion\Run";
 void Startup(bool? active,int seconds){
 using(var r=Registry.CurrentUser.CreateSubKey(RunKey)){
 if(active==true)r.SetValue("NKP02 Studio","\""+Application.ExecutablePath+"\" --tray "+Math.Max(0,Math.Min(seconds,120)));
 if(active==false)r.DeleteValue("NKP02 Studio",false);
 string val=r.GetValue("NKP02 Studio","").ToString();int delay;int.TryParse(val.Split(' ').Last(),out delay);
 Post("boot|"+(val.Contains("--tray")?"1":"0")+"|"+delay);}}
 static string Query(string type,params string[] fields){
 try{using(var q=new ManagementObjectSearcher("SELECT "+string.Join(",",fields)+" FROM Win32_"+type))
 using(var list=q.Get())return string.Join(" / ",list.Cast<ManagementObject>().Select(o=>string.Join(" · ",fields.Select(k=>(o[k]??"").ToString().Trim())))).Replace("|"," ");}
 catch{return "—";}}
 async void Specs(){
 var displays=string.Join(" / ",Screen.AllScreens.Select(s=>s.Bounds.Width+" × "+s.Bounds.Height));
 var specs=await Task.Run(()=>string.Join("|",Query("Processor","Name","NumberOfCores","NumberOfLogicalProcessors"),Query("VideoController","Name"),Query("BaseBoard","Manufacturer","Product"),Query("PhysicalMemory","PartNumber","ConfiguredClockSpeed"),Query("DiskDrive","Model"),displays));
 Post("specs|"+specs);}
 void RetryLink(){Stop();wantsSend=true;Post("sending|1");retryAt=DateTime.UtcNow.AddSeconds(5);timer.Start();Connect();}
 void SendLevel(){
 if(panel==null)return;
 try{panel.Backlight(EffectiveBlackout?0:light);}
 catch(Exception e){Stop();retryAt=DateTime.UtcNow.AddSeconds(2);Alert("밝기 전송 실패 · "+e.Message);}
 }
 void ApplyPowerState(bool wasOff){
  bool nowOff=EffectiveBlackout;
  if(wasOff!=nowOff){frames=0;stats.Restart();if(!nowOff&&panel!=null)panel.ResetFrameCache();}
  Pace();timer.Start();SendLevel();
  if(!nowOff)RequestFrame();
 }
 void OnSessionSwitch(object s,SessionSwitchEventArgs e){
  if(closing||IsDisposed||!IsHandleCreated)return;
  bool next=e.Reason==SessionSwitchReason.SessionLock?true:e.Reason==SessionSwitchReason.SessionUnlock?false:sessionLocked;
  if(next==sessionLocked)return;
  BeginInvoke(new Action(()=>{
   if(closing)return;
   bool wasOff=EffectiveBlackout;
   sessionLocked=next;
   StudioLog.Write("power.session locked="+sessionLocked);
   ApplyPowerState(wasOff);
  }));
 }
 void OnPowerModeChanged(object s,PowerModeChangedEventArgs e){
  if(closing||IsDisposed||!IsHandleCreated)return;
  bool next=e.Mode==PowerModes.Suspend?true:e.Mode==PowerModes.Resume?false:systemSuspended;
  if(next==systemSuspended)return;
  BeginInvoke(new Action(()=>{
   if(closing)return;
   bool wasOff=EffectiveBlackout;
   systemSuspended=next;
   StudioLog.Write("power.mode suspended="+systemSuspended);
   ApplyPowerState(wasOff);
  }));
 }
 void Wake(){blackout=false;light=100;Post("wake");if(panel==null)RetryLink();else SendLevel();Pace();RequestFrame();}
 void SnapshotTheme(string data,string clip=null){
 using(var d=new SaveFileDialog{Filter=StudioLanguage.Text("Studio 테마","Studio Theme","Studio テーマ","Studio 主题")+"|*.nkp02",FileName="Studio-Theme.nkp02"})if(d.ShowDialog(this)==DialogResult.OK){if(clip==null)File.WriteAllText(d.FileName,data);else WriteClipTheme(d.FileName,data,clip);}}
 void ImportTheme(){
 using(var d=new OpenFileDialog{Filter=StudioLanguage.Text("Studio 테마","Studio Theme","Studio テーマ","Studio 主题")+"|*.nkp02"})if(d.ShowDialog(this)==DialogResult.OK){
 ReadThemeFile(d.FileName);}}
}
