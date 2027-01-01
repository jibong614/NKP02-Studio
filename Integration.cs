using System;
using System.IO;
using System.Diagnostics;
using System.Linq;
using System.Security.Cryptography;
using System.Security.Principal;
using System.Threading;
using Microsoft.Win32;

internal static class Integration {
    internal const string Name = "NKP02 Studio";
    internal const string Entry = @"Software\Microsoft\Windows\CurrentVersion\Uninstall\NKP02 Studio";
    internal const string Startup = @"Software\Microsoft\Windows\CurrentVersion\Run";
    internal static readonly string Home = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), Name);
    internal static readonly string Sid = WindowsIdentity.GetCurrent().User.Value;

    internal static string Id(string kind) {
        using(var sha=SHA256.Create())
            return BitConverter.ToString(sha.ComputeHash(System.Text.Encoding.UTF8.GetBytes(Sid+" NKP02 Studio "+kind)))
                .Replace("-","").Substring(0,32).ToLowerInvariant();
    }

    internal static string TaskName(string kind) {
        return Name+" "+kind+" "+Id(kind).Substring(0,8);
    }

    internal static void WithStudioClosed(Action work) {
        using(var gate=new Mutex(false,@"Local\NKP02StudioPanel")) {
            try {
                if(!gate.WaitOne(0)) {
                    EventWaitHandle signal;
                    if(EventWaitHandle.TryOpenExisting(@"Local\NKP02StudioExit",out signal))
                        using(signal) signal.Set();
                    if(!gate.WaitOne(15000)) throw new IOException("트레이에서 Studio를 종료한 뒤 다시 시도하세요.");
                }
            } catch(AbandonedMutexException) {}
            try {
                // The mutex can be released before the executable image is unmapped.
                var installed=Path.Combine(Home,"Studio.exe");
                foreach(var process in Process.GetProcessesByName("Studio"))using(process) {
                    try {
                        if(process.HasExited || process.SessionId!=Process.GetCurrentProcess().SessionId)continue;
                        if(String.Equals(process.MainModule.FileName,installed,StringComparison.OrdinalIgnoreCase)
                            && !process.WaitForExit(15000))
                            throw new IOException("Studio 종료를 확인하지 못했습니다. 잠시 후 다시 시도하세요.");
                    }catch(InvalidOperationException){if(!process.HasExited)throw;}
                    catch(System.ComponentModel.Win32Exception){if(!process.HasExited)throw;}
                }
                work();
            } finally { gate.ReleaseMutex(); }
        }
    }

    internal static void Register(bool fullInstall) {
        string exe=Path.Combine(Home,"Studio.exe");
        using(var key=Registry.CurrentUser.CreateSubKey(Entry)) {
            key.SetValue("DisplayName",Name);
            key.SetValue("Publisher","jibong614");
            key.SetValue("DisplayVersion",StudioVersion.Number);
            key.SetValue("DisplayIcon",exe+",0");
            key.SetValue("InstallLocation",Home);
            key.SetValue("UninstallString","\""+Path.Combine(Home,"Uninstall.exe")+"\"");
            key.SetValue("URLInfoAbout","https://jibong614.github.io/NKP02-Studio/");
            key.SetValue("NoModify",1);
            key.SetValue("NoRepair",1);
        }
        if(!fullInstall) return;
        using(var key=Registry.CurrentUser.CreateSubKey(Startup)) {
            int seconds;
            int.TryParse(key.GetValue(Name,"").ToString().Split(' ').Last(),out seconds);
            key.SetValue(Name,"\""+exe+"\" --tray "+Math.Min(120,Math.Max(0,seconds)));
        }
        Links(true);
    }

    internal static void Links(bool create) {
        string exe=Path.Combine(Home,"Studio.exe");
        dynamic shell=Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
        foreach(var place in new[]{Environment.SpecialFolder.DesktopDirectory,Environment.SpecialFolder.Programs}) {
            var dir=Environment.GetFolderPath(place,Environment.SpecialFolderOption.Create);
            if(String.IsNullOrEmpty(dir)) throw new IOException("Windows 바로가기 경로를 찾지 못했습니다.");
            var file=Path.Combine(dir,Name+".lnk");
            if(!create&&!File.Exists(file))continue;
            dynamic link=shell.CreateShortcut(file);
            if(create) {
                link.TargetPath=exe;
                link.WorkingDirectory=Home;
                link.Arguments="";
                link.IconLocation=exe+",0";
                link.Save();
            } else if(String.Equals((string)link.TargetPath,exe,StringComparison.OrdinalIgnoreCase)) File.Delete(file);
        }
    }
}
