$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
& "$PSScriptRoot\restore.ps1"
New-Item -ItemType Directory -Force obj | Out-Null
$source=Get-Content App.cs -Raw
$source=$source.Replace('static Screen Extended(){return Screen.AllScreens','static bool simulateMissing; static Screen Extended(){return simulateMissing?null:Screen.AllScreens')
$source=$source.Replace('static void Main(string[] args){','static void NormalMain(string[] args){')
$source=$source.Replace('if(busy||closing)return;busy=true;', 'if(true)return;busy=true;')
$source=$source.Replace('Direction.SetExtended(true)','simulateMissing').Replace('Direction.SetExtended(false)','simulateMissing')
$source+=@"
partial class App {
 void Expect(string expected){
 if(src!=expected)throw new Exception("expected "+expected+" got "+src);
 Console.WriteLine(src+" "+display);
 }
 [STAThread]static void Main(){
 SetProcessDpiAwarenessContext(new IntPtr(-4));
 if(Extended()==null)throw new Exception("Test needs an active compatible secondary display.");
 using(var t=new App(false)){
 t.tray.Visible=false;t.wantsSend=false;t.ready=true;var h=t.Handle;
 simulateMissing=true;
 t.Command("screen");t.Expect("waiting");
 t.Maintain();t.Expect("waiting");
 simulateMissing=false;
 var change=Message.Create(h,0x007e,IntPtr.Zero,IntPtr.Zero);
 t.WndProc(ref change);Application.DoEvents();t.Expect("screen");
 int once=t.gen;t.Maintain();if(t.gen!=once)throw new Exception("duplicate");
 simulateMissing=true;t.invalidUntil=DateTime.UtcNow.AddSeconds(-1);t.Invalid();t.Expect("waiting");
 simulateMissing=false;t.Maintain();t.Expect("screen");
 simulateMissing=true;t.Command("screen");t.Expect("waiting");t.Command("cancelWait");simulateMissing=false;t.Maintain();t.Expect("clock");
 simulateMissing=true;t.Command("ready|0|0|0|0|screen");t.Expect("waiting");
 simulateMissing=false;t.Maintain();t.Expect("screen");
 t.Clear();t.monitor.Stop();t.timer.Stop();t.hud.Dispose();t.open.Dispose();t.tray.Dispose();
 }
 }
}
"@
$source|Set-Content obj\DisplayTest.cs -Encoding utf8
$refs=(Get-Content build.ps1|Where-Object {$_ -like 'Build-Binary bin\Studio *'}).Split("'")|Where-Object {$_ -like '/r:*'}
& C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /platform:x64 /nowarn:0162 /codepage:65001 /r:System.Drawing.dll /r:System.Windows.Forms.dll /r:System.Management.dll @refs /out:obj\DisplayTest.exe obj\DisplayTest.cs Studio.cs WindowCapture.cs Mixer.cs Audio.cs Music.cs Sources.cs Link.cs Direction.cs Hud.cs Sensors.cs
if($LASTEXITCODE){throw "compile"}
Copy-Item Microsoft.Web.WebView2.Core.dll,Microsoft.Web.WebView2.WinForms.dll,WebView2Loader.dll obj
.\obj\DisplayTest.exe
if($LASTEXITCODE){throw "display tests failed"}
