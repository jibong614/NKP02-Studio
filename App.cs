using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Diagnostics;
using System.IO;
using System.Windows.Forms;
using System.Runtime.InteropServices;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
using System.Linq;
using System.Threading.Tasks;
using System.Text.RegularExpressions;
static class StudioLanguage {
 [DllImport("kernel32.dll")] static extern ushort GetUserDefaultUILanguage();
 public static readonly string Windows=DetectLanguage();
 static string DetectLanguage(){
  switch(GetUserDefaultUILanguage()&0x3ff){
   case 0x12:return "ko";
   case 0x11:return "ja";
   case 0x04:return "zh";
   default:return "en";
  }
 }
 public static string Code=Windows;
 public static string Text(string ko,string en,string ja,string zh){
  switch(Code){
   case "ko":return ko;
   case "ja":return ja;
   case "zh":return zh;
   default:return en;
  }
 }
 public static System.Globalization.CultureInfo Culture {
  get {return System.Globalization.CultureInfo.GetCultureInfo(Text("ko-KR","en-US","ja-JP","zh-CN"));}
 }
}
partial class App:Form{ Hud hud;
 void SetLanguage(string code){
  if(code!="ko"&&code!="en"&&code!="ja"&&code!="zh")return;
  StudioLanguage.Code=code;
  var items=tray.ContextMenuStrip.Items;
  items[0].Text=StudioLanguage.Text("Studio 열기","Open Studio","Studio を開く","打开 Studio");
  items[1].Text=StudioLanguage.Text("전송 시작 / 중지","Start / stop streaming","送信開始・停止","开始 / 停止传输");
  items[2].Text=StudioLanguage.Text("패널 화면 켜기 / 끄기","Turn screen on / off","画面オン・オフ","打开 / 关闭屏幕");
  items[3].Text=StudioLanguage.Text("화면 복구 · 밝기 100%","Restore screen · 100%","画面復元・明るさ100%","恢复屏幕 · 亮度100%");
  items[4].Text=StudioLanguage.Text("다시 연결","Reconnect","再接続","重新连接");
  presetMenu.Text=StudioLanguage.Text("화면 프리셋","Screen presets","画面プリセット","画面预设");
  items[6].Text=StudioLanguage.Text("진단 로그 열기","Open diagnostic log","診断ログを開く","打开诊断日志");
  items[7].Text=StudioLanguage.Text("종료","Exit","終了","退出");
 }
 [DllImport("user32.dll")]static extern bool SetProcessDpiAwarenessContext(IntPtr c);
 WebView2 ui=new WebView2(),yt;CoreWebView2Environment env;
 Timer timer=new Timer();PanelLink panel;Decoder movie;Rectangle area;
 WindowCapture capture;
 Bitmap captured;
 bool captureMinimized;
 int mode=1,x=50,y=50,zoom=100,fps=30,gen,frames;bool flip,mouse=true,busy,closing;string src="clock",display;
 Stopwatch stats=Stopwatch.StartNew(),preview=Stopwatch.StartNew();
 string root=Application.StartupPath,areaFile=Path.Combine(Application.StartupPath,"area.txt");
 Bitmap last;NotifyIcon tray;
 Icon windowIcon, trayIcon;
 static Icon LoadTrayIcon(){
     using(var stream=typeof(App).Assembly.GetManifestResourceStream("NKP02.Tray.ico")){
         return stream==null ? (Icon)SystemIcons.Application.Clone() : new Icon(stream, SystemInformation.SmallIconSize);
     }
 }
 bool startup,ytReady,wantsSend=true,ready; int savedSecond,ytIndex;bool ytPaused;
 DateTime retryAt;
 System.Threading.EventWaitHandle open,exit;
 Timer monitor=new Timer{Interval=1500};
 // A minimized WebView can throttle JS timers. Keep the animation clock on
 // the WinForms thread and allow only one outstanding request per page.
 readonly Timer motionClock=new Timer{Interval=125};
 bool motionPending;
 readonly Stopwatch motionSample=new Stopwatch();
 int updatedLayers, sentFrames;
 string motionState;
 void MeasureMotion(){
  string state=!Visible?"tray":WindowState==FormWindowState.Minimized?"minimized":"window";
  if(state!=motionState||motionSample.ElapsedMilliseconds>=30000){
   if(motionSample.ElapsedMilliseconds>=1000){
    double elapsed=motionSample.Elapsed.TotalSeconds;
    StudioLog.Write(String.Format("motion.sample state={0} seconds={1:F1} layers/s={2:F1} sent/s={3:F1}",
      motionState,elapsed,updatedLayers/elapsed,sentFrames/elapsed));
   }
   motionState=state;
   updatedLayers=sentFrames=0;
   motionSample.Restart();
  }
 }
 void RequestMotionFrame(){
  if(closing||EffectiveBlackout||ui.CoreWebView2==null)return;
  MeasureMotion();
  if(motionPending)return;
  motionPending=true;
  try{Post("motionFrame");}
  catch(Exception ex){
   motionPending=false;
   motionClock.Stop();
   StudioLog.Error("motion.request",ex);
  }
 }
 const string ExitEvent="Local\\NKP02StudioExit";
 const string OpenEvent="Local\\NKP02StudioShow";
 // Only register shortcuts for saved slots. The tray uses the same activation path.
 [DllImport("user32.dll",SetLastError=true)]
 static extern bool RegisterHotKey(IntPtr hwnd,int id,uint modifiers,uint key);
 [DllImport("user32.dll",SetLastError=true)]
 static extern bool UnregisterHotKey(IntPtr hwnd,int id);
 const int PresetHotKeyBase=0x5400;
 readonly System.Collections.Generic.HashSet<int> presetKeys=new System.Collections.Generic.HashSet<int>();
 ToolStripMenuItem presetMenu;
 void ReleasePresetKeys(){
     foreach(int slot in presetKeys)UnregisterHotKey(Handle,PresetHotKeyBase+slot);
     presetKeys.Clear();
 }
 void ConfigurePresetKeys(string[] args){
     ReleasePresetKeys();
     presetMenu.DropDownItems.Clear();
     var unavailable=new System.Collections.Generic.List<int>();
     for(int slot=1;slot<=9 && slot+1<args.Length;slot++){
         string title=Uri.UnescapeDataString(args[slot+1]);
         if(String.IsNullOrEmpty(title))continue;
         int number=slot;
         var item=new ToolStripMenuItem(title.Replace("&","&&"));
         item.Click+=(sender,e)=>Post("preset|"+number);
         if(args[1]=="1"){
             const uint modifiers=0x0001|0x0002|0x4000;
             if(RegisterHotKey(Handle,PresetHotKeyBase+slot,modifiers,(uint)(0x30+slot))){
                 presetKeys.Add(slot);
                 item.ShortcutKeyDisplayString="Ctrl + Alt + "+slot;
             }else unavailable.Add(slot);
         }
         presetMenu.DropDownItems.Add(item);
     }
     presetMenu.Enabled=presetMenu.DropDownItems.Count>0;
     Post("presetKeys|"+String.Join(",",unavailable));
 }
 void Maintain(){
 if(exit.WaitOne(0)){ExitStudio("command.exit");return;}
 if(open.WaitOne(0))Restore();
 if(!ready||closing)return;Watch();
 CheckPendingScreen();
 if(wantsSend&&panel==null&&DateTime.UtcNow>=retryAt){retryAt=DateTime.UtcNow.AddSeconds(5);Connect();}
 if(movie!=null&&movie.Frames>0)Post("progress|"+movie.Seconds+"|0|"+(movie.paused?1:0));
 }
 [STAThread]static void Main(string[] args){
 if(args.Length==1&&args[0]=="--exit"){
  System.Threading.EventWaitHandle handle;
  if(System.Threading.EventWaitHandle.TryOpenExisting(ExitEvent,out handle))using(handle)handle.Set();
  return;
 }
 int delay;if(args.Length==2&&args[0]=="--tray"&&int.TryParse(args[1],out delay)&&delay>0)System.Threading.Thread.Sleep(Math.Min(delay,120)*1000);try{SetProcessDpiAwarenessContext(new IntPtr(-4));}catch{}
 bool first;using(var gate=new System.Threading.Mutex(true,"Local\\NKP02StudioPanel",out first)){if(!first){if(!args.Contains("--tray"))try{using(var ev=System.Threading.EventWaitHandle.OpenExisting(OpenEvent))ev.Set();}catch{}return;}
  bool trayMode=args.Contains("--tray");
  StudioLog.Start(trayMode);
  try{
   Application.EnableVisualStyles();
   Application.Run(new App(trayMode));
   StudioLog.Write("session.end");
  }catch(Exception ex){
   StudioLog.Error("session.failure",ex);
   throw;
  }
 }
}
 bool exitRequested;
 string exitReason;
 void ExitStudio(string reason){
  exitReason=reason;
  exitRequested=true;
  Close();
 }
 void HideToTray(string reason){
  StudioLog.Write("tray.hide "+reason+" source="+src+" connected="+(panel!=null));
  Hide();
 }

 App(bool start){
  open=new System.Threading.EventWaitHandle(false,System.Threading.EventResetMode.AutoReset,OpenEvent);
  exit=new System.Threading.EventWaitHandle(false,System.Threading.EventResetMode.AutoReset,ExitEvent);
 motionClock.Tick+=(s,e)=>RequestMotionFrame();
 monitor.Tick+=(s,e)=>Maintain();monitor.Start();
 Microsoft.Win32.SystemEvents.SessionSwitch+=OnSessionSwitch;
 Microsoft.Win32.SystemEvents.PowerModeChanged+=OnPowerModeChanged;
 hud=new Hud(Post);startup=start;if(start){Opacity=0;ShowInTaskbar=false;}Text="NKP02 Studio";StartPosition=FormStartPosition.CenterScreen;ClientSize=new Size(1220,878);MinimumSize=new Size(990,700);
 BackColor=Color.FromArgb(15,18,26);ui.DefaultBackgroundColor=BackColor;ui.Dock=DockStyle.Fill;Controls.Add(ui);
 windowIcon=System.Drawing.Icon.ExtractAssociatedIcon(Application.ExecutablePath);
 if(windowIcon!=null)Icon=windowIcon;
 trayIcon=LoadTrayIcon();
 tray=new NotifyIcon{Text=Text,Icon=trayIcon,Visible=true};tray.DoubleClick+=(s,e)=>Restore();
 tray.BalloonTipClicked+=(s,e)=>{if(updateNotice){updateNotice=false;Restore();}};
 var menu=new ContextMenuStrip();menu.Items.Add("Studio 열기",null,(s,e)=>Restore());menu.Items.Add("전송 시작 / 중지",null,(s,e)=>Toggle());menu.Items.Add("패널 화면 켜기 / 끄기",null,(s,e)=>Post("panelToggle"));menu.Items.Add("화면 복구 · 밝기 100%",null,(s,e)=>Wake());menu.Items.Add("다시 연결",null,(s,e)=>RetryLink());presetMenu=new ToolStripMenuItem("화면 프리셋"){Enabled=false};
 menu.Items.Add(presetMenu);
 menu.Items.Add("진단 로그 열기",null,(s,e)=>{
  try{Process.Start("notepad.exe","\""+StudioLog.PathName+"\"");}
  catch(Exception ex){StudioLog.Error("log.open",ex);MessageBox.Show(ex.Message);}
 });
 menu.Items.Add("종료",null,(s,e)=>ExitStudio("tray.exit"));tray.ContextMenuStrip=menu;
 SetLanguage(StudioLanguage.Windows);
 #if DEBUG
 if(!startup&&Debugger.IsAttached){
     var desktop=Screen.PrimaryScreen.WorkingArea;
     StartPosition=FormStartPosition.Manual;
     Location=new Point(desktop.Left,desktop.Top+Math.Max(0,(desktop.Height-Height)/2));
 }
 #endif
 Shown+=async(s,e)=>{try{
 // Keep WebView2 on software rendering when the Windows display topology changes.
 // Limit the switch to Studio's environment, including its embedded player.
 const string browserArgs="--disable-gpu --disable-backgrounding-occluded-windows --disable-renderer-backgrounding";
 env=await CoreWebView2Environment.CreateAsync(null,Path.Combine(root,"profile"),new CoreWebView2EnvironmentOptions(browserArgs));
 await Init(ui,"ui");
 BindClips(ui.CoreWebView2);
 await ui.CoreWebView2.AddScriptToExecuteOnDocumentCreatedAsync("window.windowsLanguage='"+StudioLanguage.Windows+"';window.studioVersion='"+StudioVersion.Label+"';");
 ui.CoreWebView2.NavigationStarting+=(sender,args)=>{motionClock.Stop();motionPending=false;};
 ui.CoreWebView2.WebMessageReceived+=(o,a)=>{if(a.Source.StartsWith("https://studio.local/"))Command(a.TryGetWebMessageAsString());};
 ui.Source=new Uri("https://studio.local/index.html");
  StudioLog.Write("webview.initialized");
 }catch(Exception ex){
  StudioLog.Error("webview.startup",ex);
  if(!startup)MessageBox.Show(ex.Message);
  ExitStudio("startup.failure");
 }};
 Resize+=(s,e)=>{if(WindowState!=FormWindowState.Minimized)RequestFrame();};timer.Tick+=async(s,e)=>await Render();timer.Interval=33;
 FormClosing+=OnStudioClosing;
 }

 void OnStudioClosing(object sender,FormClosingEventArgs e){
 if(e.Cancel||closing)return;
 if(e.CloseReason==CloseReason.UserClosing&&!exitRequested){
  e.Cancel=true;
  HideToTray("window.close");
  return;
 }
 StudioLog.Write("session.closing reason="+(exitReason??e.CloseReason.ToString())+
  " source="+src+" connected="+(panel!=null));
 closing=true;
 updateCancellation.Cancel();
 if(clipJob!=null)clipJob.Cancel();
 ReleasePresetKeys();
 Microsoft.Win32.SystemEvents.SessionSwitch-=OnSessionSwitch;
 Microsoft.Win32.SystemEvents.PowerModeChanged-=OnPowerModeChanged;
 motionClock.Dispose();
 monitor.Stop();
 timer.Stop();
 // Clear resets the source. Restore the desktop before clearing it, without saving a new source.
 if(src=="screen"||src=="waiting")Direction.SetExtended(false);
 if(meterTimer!=null)meterTimer.Dispose();
 if(sidePanel!=null)sidePanel.Dispose();
 if(scene!=null)scene.Dispose();
 open.Dispose();
 exit.Dispose();
 Clear();
 Stop();
 hud.Dispose();
 tray.Dispose();
 trayIcon.Dispose();
 if(windowIcon!=null)windowIcon.Dispose();
 if(last!=null)last.Dispose();
 }
 protected override bool ShowWithoutActivation{get{return startup;}} void Restore(){StudioLog.Write("tray.restore");startup=false;Opacity=1;ShowInTaskbar=true;Show();WindowState=FormWindowState.Normal;Activate();RequestFrame();}
 async Task Init(WebView2 web,string folder){
 await web.EnsureCoreWebView2Async(env);
 var c=web.CoreWebView2;string host=folder=="ui"?"studio.local":"nkp02.live.local";
 c.ProcessFailed+=(sender,args)=>{
  StudioLog.Write("webview.failure view="+folder+" kind="+args.ProcessFailedKind+
   " reason="+args.Reason+" exitCode="+args.ExitCode);
 };
 c.SetVirtualHostNameToFolderMapping(host,Path.Combine(root,folder),CoreWebView2HostResourceAccessKind.Deny);
 c.Settings.AreDevToolsEnabled=false;c.Settings.AreDefaultContextMenusEnabled=false;
 c.NavigationStarting+=(s,e)=>{if(!e.Uri.StartsWith("https://"+host+"/"))e.Cancel=true;};
 c.NewWindowRequested+=(s,e)=>{e.Handled=true;};
 }
 void Post(string s){if(!closing&&ui.CoreWebView2!=null)ui.CoreWebView2.PostWebMessageAsString(s);}
 void Alert(string s){Post("note|"+s);}
 void Clear(){
 if(capture!=null){capture.Dispose();capture=null;}
 if(captured!=null){captured.Dispose();captured=null;}
 captureMinimized=false;
 gen++;invalidUntil=DateTime.MinValue;ytReady=false;if(movie!=null){movie.Dispose();movie=null;}
 if(yt!=null){var old=yt;yt=null;Controls.Remove(old);old.Dispose();}area=Rectangle.Empty;display=null;src="clock";}
 void Switch(string kind,string title){StudioLog.Write("source="+kind);src=kind;Post("source|"+kind+"|"+title);timer.Start();}
 void Stop(){if(panel!=null){panel.Dispose();panel=null;}Post("off");}
 void Toggle(){wantsSend=!wantsSend;Post("sending|"+(wantsSend?"1":"0"));if(!wantsSend){Stop();return;}Connect();} void Connect(){
 if(panel!=null){Post("backlight|"+(panel.HasBacklight?"1":"0"));Post("on|"+panel.port.PortName);return;}
 try{panel=new PanelLink();panel.Identify();panel.Backlight(EffectiveBlackout?0:light);Post("backlight|"+(panel.HasBacklight?"1":"0"));frames=0;stats.Restart();Post("on|"+panel.port.PortName);timer.Start();RequestFrame();}
 catch(UnauthorizedAccessException ex){StudioLog.Error("device.connect",ex);Stop();Alert("COM 포트를 사용 중입니다. 기존 Live 또는 NACODEX를 종료하세요.");}
 catch(Exception e){StudioLog.Error("device.connect",e);Stop();Alert(e.Message);}}
 static Screen Extended(){return Screen.AllScreens.FirstOrDefault(m=>!m.Primary&&Direction.Supported(m.Bounds.Width,m.Bounds.Height));}
   bool manualOutput;bool tall,reverse;int lastAngle=-1;DateTime invalidUntil,checkAt;
 void Orient(bool vertical,bool inverted){
 tall=vertical;reverse=inverted;Post("orientation|"+(tall?"1":"0")+"|"+(reverse?"1":"0"));}
 void Follow(Screen m){
 int angle=Direction.Current(m.DeviceName);lastAngle=angle;
 if(!manualOutput)Orient(m.Bounds.Height>m.Bounds.Width,angle>=2);checkAt=DateTime.UtcNow.AddMilliseconds(600);invalidUntil=DateTime.MinValue;}
 void Invalid(){
 if(invalidUntil==DateTime.MinValue)invalidUntil=DateTime.UtcNow.AddSeconds(4);
 if(DateTime.UtcNow>=invalidUntil){invalidUntil=DateTime.MinValue;Fallback();}}
 protected override void WndProc(ref Message message){
 const int WM_DISPLAYCHANGE=0x007E;
 base.WndProc(ref message);
 if(message.Msg==0x0312&&ready&&!closing){
     int slot=message.WParam.ToInt32()-PresetHotKeyBase;
     if(presetKeys.Contains(slot))Post("preset|"+slot);
 }
 if(message.Msg==WM_DISPLAYCHANGE&&ready&&!closing&&IsHandleCreated&&src=="waiting")
 BeginInvoke(new Action(CheckPendingScreen));
 }
 void CheckPendingScreen(){
 if(closing||src!="waiting")return;
 var m=Extended();
 if(m!=null){StartScreen(m);RequestFrame();}
 }
 void WaitForScreen(){
 if(src=="waiting")return;
 Clear();Switch("waiting","확장 화면 연결 대기");
 Alert("NKP02 확장 화면을 기다리는 중입니다.");
 }
 void Fallback(){
 if(display!=null){WaitForScreen();return;}
 Clear();Switch("clock","시계");Post("fallback");Alert("캡처 영역이 사라져 시계로 전환했습니다.");
 }
 void LeaveExtension(){
 presetAngle=null;
 if(src!="screen"&&src!="waiting")return;
 Clear();Switch("clock","시계");
 if(!Direction.SetExtended(false))Alert("자동 복귀할 수 없습니다. Windows 디스플레이 설정을 확인하세요.");
 }
 void Extend(){
 var m=Extended();
 if(m==null){
 WaitForScreen();
 if(Direction.SetExtended(true))CheckPendingScreen();
 else Alert("자동 확장할 수 없습니다. Win + P에서 확장을 선택하면 자동 연결됩니다.");
 return;}
 StartScreen(m);
 }
 int? presetAngle;
 void PresetSource(string[] args){
     bool vertical=args[2]=="1",inverted=args[3]=="1";
     if(args[1]=="screen"){
         presetAngle=(vertical?1:0)+(inverted?2:0);
         Extend();
         return;
     }
     presetAngle=null;
     manualOutput=true;
     if(args[1]=="region"){
         int[] coords=args[4].Split(',').Select(int.Parse).ToArray();
         var target=new Rectangle(coords[0],coords[1],coords[2],coords[3]);
         if(!Screen.AllScreens.Any(m=>m.Primary&&m.Bounds.Contains(target))&&
            !Screen.AllScreens.Any(m=>m.DeviceName!=display&&m.Bounds.Contains(target))){
             Post("presetError|저장한 영역을 사용할 수 없습니다. 모니터 위치를 확인하세요.");
             return;
         }
         LeaveExtension();
         Orient(vertical,inverted);
         SetArea(target,args[5]=="1",true);
     }else{
         Orient(vertical,inverted);
         if(args[1]=="clock"){
             if(src=="screen"||src=="waiting")LeaveExtension();
             else if(src!="clock"){Clear();Switch("clock","시계");}
         }
     }
 }
 void StartScreen(Screen m){
 bool resumed=src=="waiting";
 if(presetAngle.HasValue){
     int angle=presetAngle.Value;
     presetAngle=null;
     if(Direction.Current(m.DeviceName)!=angle){
         try{Direction.Apply(m,angle);}
         catch(Exception ex){Alert(ex.Message);}
     }
 }
 Clear();manualOutput=false;display=m.DeviceName;area=m.Bounds;Follow(m);Switch("screen","확장 모니터  ·  "+display.Substring(4));
 if(resumed)Alert("NKP02 확장 화면에 자동으로 연결했습니다.");
 }
 void SetArea(Rectangle r,bool remember=true,bool fromPreset=false){
 if(!Screen.AllScreens.Any(m=>m.Bounds.Contains(r))||r.Width<16||r.Height<16){Alert("현재 화면 밖의 영역입니다.");return;}
 Clear();area=r;
 string coordinates=String.Join(",",r.X,r.Y,r.Width,r.Height);
 if(remember)File.WriteAllText(areaFile,coordinates);
 Switch("region","영역  "+r.Width+" × "+r.Height+"  ·  "+r.X+", "+r.Y+"|"+coordinates+(fromPreset?"|preset":""));}
 void Pick(int w,int h,bool ratio){
 if(w!=0&&!Screen.AllScreens.Any(m=>m.Bounds.Width>=w&&m.Bounds.Height>=h)){Alert("이 크기가 들어가는 모니터가 없습니다.");return;}
 timer.Stop();Hide();try{using(var p=new Picker(w,h,ratio,tall)){if(p.ShowDialog()==DialogResult.OK){SetArea(p.Selected);}}}finally{Show();Activate();timer.Start();}}
 async Task Youtube(string id,string list,string loop,string mute){
 if(!Regex.IsMatch(id,@"^(?:[a-zA-Z0-9_-]{11})?$")||!Regex.IsMatch(list,@"^[a-zA-Z0-9_-]{0,160}$")||id+list=="")throw new Exception("YouTube 주소를 확인하세요.");
 Clear();int ticket=gen;var web=yt=new WebView2{Size=new Size(1280,720),TabStop=false,DefaultBackgroundColor=Color.Black};
 Controls.Add(web);web.SendToBack();ui.BringToFront();
 await Init(web,"player");if(ticket!=gen)return;
 if(panel==null&&wantsSend)Connect();
 web.CoreWebView2.WebMessageReceived+=(s,e)=>{if(ticket!=gen||!e.Source.StartsWith("https://nkp02.live.local/"))return;var m=e.TryGetWebMessageAsString();if(m.StartsWith("progress|")||m.StartsWith("track|")){Post(m);return;}if(m=="videoReady"){ytReady=true;RequestFrame();return;}if(m=="end")Post("end");else Alert(m);};
 web.Source=new Uri("https://nkp02.live.local/play.html?v="+id+"&list="+list+"&loop="+(loop=="1"?1:0)+"&mute="+(mute=="1"?1:0)+"&start="+savedSecond+"&index="+ytIndex+"&paused="+(ytPaused?1:0));
 Switch("youtube","YouTube  ·  "+(list!=""?"플레이리스트":id));}
 async void Command(string raw){
 try{var a=raw.Split('|');switch(a[0]){
 case "checkUpdate":CheckForUpdates();return;
 case "installUpdate":InstallUpdate();return;
 case "language":SetLanguage(a[1]);break;
 case "light":
  bool wasOff=EffectiveBlackout;
  light=Math.Max(1,Math.Min(100,int.Parse(a[1])));blackout=a[2]=="1";compat=a[3]=="1";
  if(a.Length>4)lockAutoOff=a[4]=="1";
  if(wasOff!=EffectiveBlackout){frames=0;stats.Restart();if(!EffectiveBlackout&&panel!=null)panel.ResetFrameCache();}
  Pace();timer.Start();SendLevel();break;
 case "motionClock":
  motionClock.Enabled=a[1]=="1";
  if(!motionClock.Enabled){motionSample.Reset();motionState=null;}
  return;
 case "motionDone":motionPending=false;return;
 case "layer":
  SetScene(a[1],a.Length>2&&a[2]=="1",a.Length>3&&a[3]=="1");
  if(motionClock.Enabled&&a[1].Length>0)updatedLayers++;
  break;
 case "demand":hud.Demand(a[1]=="1",a[2]=="1");break;
 case "boot":Startup(a.Length==1?(bool?)null:a[1]=="1",a.Length>2?int.Parse(a[2]):0);return;
 case "mixer":Mixer();return;
 case "volume":Mixer(int.Parse(a[1]),int.Parse(a[2]),int.Parse(a[3]));return;
 case "musicAction":MusicAction(a[1]);return;
 case "audio":Audio(a[1]=="1");return;case "song":ReadSong();return;
 case "specs":Specs();return;
 case "retry":RetryLink();break;
 case "chooseClip":await ChooseClip();return;
 case "cancelClip":if(clipJob!=null)clipJob.Cancel();return;
 case "discardClip":if(a.Length>1&&ClipId(a[1])&&Directory.Exists(ClipDir))try{File.Delete(ClipPath(a[1]));}catch(IOException){}return;
 case "exportClip":SnapshotTheme(raw.Substring(a[0].Length+a[1].Length+2),a[1]);return;
 case "export":SnapshotTheme(raw.Substring(7));return;
 case "import":ImportTheme();return;
 case "sidePanel":SetSidePanel(a);break;
 case "temperatureWarning":temperatureWarning=a[1];break;
 case "windows":Post(WindowCapture.List());return;
 case "window":
     var target=new IntPtr(long.Parse(a[1]));
     var requested=new WindowCapture(target,mouse);
     if(a.Length>2&&requested.Name!=Uri.UnescapeDataString(a[2])){
         requested.Dispose();
         Post("presetError|저장된 창을 찾을 수 없습니다. 창을 다시 선택하세요.");return;
     }
     LeaveExtension();
     Clear();
     capture=requested;
     Switch("window",capture.Name+"|"+target.ToInt64());
     break;
 case "presetKeys":ConfigurePresetKeys(a);break;
 case "presetSource":PresetSource(a);break;
 case "hudMove":hud.MoveTo(int.Parse(a[1]),int.Parse(a[2]));break;
 case "hud":hud.Configure(a);break;case "apps":hud.ListApps();break;case "ready":
 ready=true;wantsSend=a[1]=="1";Orient(a[2]=="1",a[3]=="1");TopMost=a[4]=="1";
 if(startup){Hide();Opacity=1;}
 if(a[5]=="screen")Extend();
 else if(a[5]=="region"&&File.Exists(areaFile)){Switch("clock","영역 확인 중");Command("last");}
 else if(a[5]=="window"){Switch("clock","시계");Post("resumeWindow");}
 else if(a[5]=="file"||a[5]=="youtube"){src="clock";timer.Start();Post("resume");}
 else Switch("clock","시계");
 if(wantsSend)Connect();
 if(!initialUpdateCheck){
  initialUpdateCheck=true;
  CheckForUpdates();
 }
 break;
 case "turn":if(a[2]=="screen"){Direction.Apply(Extended(),a[1]=="1"?1:0);Extend();}else {manualOutput=true;Orient(a[1]=="1",false);}break;case "screen":presetAngle=null;Extend();break;case "cancelWait":LeaveExtension();break;case "displaySettings":Process.Start("ms-settings:display");break;
 case "clock":if(src=="screen"||src=="waiting"){LeaveExtension();break;}Clear();Switch("clock","시계");break;
 case "send":Toggle();break;
 case "minimize":if(!startup)WindowState=FormWindowState.Minimized;break;case "tray":HideToTray("toolbar");break;
 case "top":TopMost=a[1]=="1";break;
 case "pick":LeaveExtension();Pick(int.Parse(a[1]),int.Parse(a[2]),a.Length>3&&a[3]=="1");break;
 case "last":if(!File.Exists(areaFile)){Alert("먼저 영역을 선택하세요.");break;}LeaveExtension();var n=File.ReadAllText(areaFile).Split(',').Select(int.Parse).ToArray();SetArea(new Rectangle(n[0],n[1],n[2],n[3]));break;
 case "settings":mode=int.Parse(a[1]);x=int.Parse(a[2]);y=int.Parse(a[3]);zoom=int.Parse(a[4]);fps=int.Parse(a[5]);flip=a[6]=="1";mouse=a[7]=="1";if(capture!=null)capture.SetCursor(mouse);Pace();break;
 case "browse":using(var d=new OpenFileDialog{Multiselect=true,Filter=StudioLanguage.Text("동영상","Video","動画","视频")+"|*.mp4;*.webm;*.mov;*.avi;*.gif;*.mkv;*.m4v"})if(d.ShowDialog(this)==DialogResult.OK)foreach(string path in d.FileNames)Post("file|"+path);break;
 case "local":if(!File.Exists(a[1])||!Regex.IsMatch(a[1],@"\.(mp4|webm|mov|avi|gif|mkv|m4v)$",RegexOptions.IgnoreCase)){Post("mediaError|파일을 찾을 수 없습니다.");return;}
 LeaveExtension();Clear();savedSecond=a.Length>2?Math.Max(0,int.Parse(a[2])):0;movie=new Decoder(a[1],fps,savedSecond);if(a.Length>3&&a[3]=="1")movie.paused=true;Switch("file",Path.GetFileName(a[1]));break;
 case "youtube":LeaveExtension();savedSecond=a.Length>5?Math.Max(0,int.Parse(a[5])):0;ytIndex=a.Length>6?Math.Max(0,int.Parse(a[6])):0;ytPaused=a.Length>7&&a[7]=="1";await Youtube(a[1],a[2],a[3],a[4]);break;
 case "browser":if(Regex.IsMatch(a[1],@"^https://www\.youtube\.com/(watch\?v=|playlist\?list=)[a-zA-Z0-9_-]+$"))Process.Start(a[1]);break;
 
 case "control":if(movie!=null&&a[1]=="pause"){movie.paused=!movie.paused;Post("progress|"+movie.Seconds+"|0|"+(movie.paused?1:0));Alert(movie.paused?"일시 정지":"재생 중");}
 if(yt!=null&&yt.CoreWebView2!=null)yt.CoreWebView2.PostWebMessageAsString(a[1]);break;
 case "snap":if(last!=null)using(var d=new SaveFileDialog{Filter="PNG|*.png",FileName="NKP02-"+DateTime.Now.ToString("yyyyMMdd-HHmmss")+".png"})if(d.ShowDialog(this)==DialogResult.OK)last.Save(d.FileName,ImageFormat.Png);break;
 } RequestFrame();}catch(Exception ex){StudioLog.Error("command source="+src,ex);if(raw.StartsWith("window|"))Post("presetError|창 캡처 실패 · "+ex.Message);else if(raw.StartsWith("local|")||raw.StartsWith("youtube|"))Post("mediaError|"+ex.Message);else Alert(ex.Message);}}
 bool queued,again,priority;
 void RequestFrame(){
 if(closing||!IsHandleCreated||!timer.Enabled)return;
 priority=true;
 if(busy){again=true;return;}
 if(queued)return;
 queued=true;
 BeginInvoke(new Action(async ()=>{queued=false;if(priority&&timer.Enabled&&!closing)await Render();}));
 }
 string previousHudBounds;
 void ReportHudBounds(Rectangle rect,Size frame){
     // The preview is flipped after compositing. Report its displayed coordinates.
     if(flip&&!rect.IsEmpty){
         rect.X=frame.Width-rect.Right;
         rect.Y=frame.Height-rect.Bottom;
     }
     var space=SourceBounds(frame).Size;
     string msg=rect.IsEmpty?"hudBounds|":String.Join("|","hudBounds",rect.X,rect.Y,
         rect.Width,rect.Height,frame.Width,frame.Height,flip?1:0,space.Width,space.Height);
     if(msg==previousHudBounds)return;
     previousHudBounds=msg;
     Post(msg);
 }
 async Task Render(){
 if(busy||closing)return;busy=true;int ticket=gen;
 try{
 bool full=solid&&scene!=null&&scene.Width==(tall?462:1920);
 if(movie!=null&&movie.ended){string err=movie.error;movie.Dispose();movie=null;if(err==null)Post("end");else {Switch("clock","시계");Alert(err);}}
 if(blackout||full){
 if(last!=null)last.Dispose();
 last=blackout?new Bitmap(tall?462:1920,tall?1920:462):(Bitmap)scene.Clone();
 }else{
 Bitmap raw=null;
 if(src=="youtube"){
 var web=yt;if(!ytReady||web==null||web.CoreWebView2==null)return;
 using(var ms=new MemoryStream()){await web.CoreWebView2.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Jpeg,ms);if(ticket!=gen||closing||blackout||solid&&scene!=null&&scene.Width==(tall?462:1920))return;ms.Position=0;using(var img=Image.FromStream(ms))raw=new Bitmap(img);}}
 else if(movie!=null){
 if(movie.ended){string err=movie.error;movie.Dispose();movie=null;timer.Stop();if(err==null)Post("end");else {Switch("clock","시계");Alert(err);}return;}
 raw=movie.Read();if(raw==null)return;}
 else if(capture!=null){
     var current=capture;
     if(current.Closed){Clear();Switch("clock","시계");Alert("캡처 창이 닫혀 시계로 돌아왔습니다.");return;}
     if(current.Minimized!=captureMinimized){
         captureMinimized=current.Minimized;
         Post("windowStatus|"+(captureMinimized?"최소화됨 · 마지막 화면 유지":"창 캡처 중"));
     }
     var frame=await current.Read();
     if(ticket!=gen||closing||current!=capture){if(frame!=null)frame.Dispose();return;}
     if(frame!=null){if(captured!=null)captured.Dispose();captured=frame;}
     if(captured==null)return;
     raw=(Bitmap)captured.Clone();
 }
 else if(!area.IsEmpty){
 if(display!=null){var m=Extended();if(m==null){Invalid();return;}
 if(m.DeviceName!=display||area!=m.Bounds||invalidUntil!=DateTime.MinValue||(DateTime.UtcNow>=checkAt&&Direction.Current(m.DeviceName)!=lastAngle)){Follow(m);display=m.DeviceName;}
 if(DateTime.UtcNow>=checkAt)checkAt=DateTime.UtcNow.AddMilliseconds(600);area=m.Bounds;}
 if(!Screen.AllScreens.Any(m=>m.Bounds.Contains(area))){Fallback();return;}
 raw=new Bitmap(area.Width,area.Height);using(var g=Graphics.FromImage(raw)){g.CopyFromScreen(area.Location,Point.Empty,area.Size);var p=Cursor.Position;if(mouse&&area.Contains(p))Cursors.Default.Draw(g,new Rectangle(p.X-area.X,p.Y-area.Y,32,32));}}
 else raw=tall?Direction.Clock():PanelLink.Clock(StudioLanguage.Culture);
 using(raw){
 if(last!=null)last.Dispose();
 var bounds=SourceBounds(new Size(tall?462:1920,tall?1920:462));
 bool media=src=="file"||src=="youtube"||src=="window";
 int fit=(sidePanel!=null||src=="region"&&Math.Abs((tall?raw.Width:raw.Height)-(tall?raw.Height:raw.Width)*462d/1920)>1)?0:1;
 last=media?Framing.Fit(raw,mode,x,y,zoom,tall,bounds):Framing.Fit(raw,fit,50,50,100,tall,bounds);}
 if(scene!=null&&scene.Size==last.Size)using(var painter=Graphics.FromImage(last))painter.DrawImage(scene,SourceBounds(last.Size));}
 if(full&&!blackout&&sidePanel!=null){
   var previous=last;
   last=Framing.Fit(previous,0,50,50,100,tall,SourceBounds(previous.Size));
   previous.Dispose();
 }
 DrawSidePanel(last);
 Rectangle hudBounds=hud.Draw(last,EffectiveBlackout||hideHud,SourceBounds(last.Size).Size);Compose(last);if(panel!=null&&!(panel.HasBacklight&&EffectiveBlackout)){if(panel.Send(last,(tall?0:1)+((flip^reverse)?2:0))){frames++;if(motionClock.Enabled)sentFrames++;sentAt=DateTime.Now;}if(panel.Congested){bool logged=congestedUntil<=DateTime.UtcNow;congestedUntil=DateTime.UtcNow.AddSeconds(8);Pace();if(logged)StudioLog.Write("link.congested bytes="+panel.bytes);}
 if(stats.ElapsedMilliseconds>=1000){Post("stats|"+(frames/stats.Elapsed.TotalSeconds).ToString("F1")+"|"+(panel.bytes/1024)+"|"+panel.port.PortName);stats.Restart();frames=0;}}
 if(Visible&&WindowState!=FormWindowState.Minimized&&(priority||preview.ElapsedMilliseconds>=33)){
 ReportHudBounds(hudBounds,last.Size);
 using(var thumb=new Bitmap(last,tall?212:880,tall?880:212))using(var ms=new MemoryStream()){if(flip)thumb.RotateFlip(RotateFlipType.Rotate180FlipNone);thumb.Save(ms,ImageFormat.Jpeg);Post("img|"+Convert.ToBase64String(ms.ToArray()));}priority=false;preview.Restart();}
 }catch(Exception e){if(ticket==gen&&!closing){StudioLog.Error("render source="+src,e);if(capture!=null){Clear();Switch("clock","시계");Alert("창 캡처 중단 · "+e.Message);}
 else if((display!=null||!area.IsEmpty)&&e is System.ComponentModel.Win32Exception){if(display!=null)Invalid();else Fallback();}else if(panel!=null){if(compat){slowUntil=DateTime.UtcNow.AddSeconds(30);Pace();}Stop();retryAt=DateTime.UtcNow.AddSeconds(3);timer.Start();Alert(e.Message);}else{timer.Stop();Alert(e.Message);}}}finally{busy=false;if(again){again=false;RequestFrame();}}
 }
}














