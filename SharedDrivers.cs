using System;
using System.IO;
using System.Management;
using System.Diagnostics;
using System.Linq;
using System.Text.RegularExpressions;
using System.Security.Cryptography;
using Microsoft.Win32;

// Only recognize the exact packages shipped by Studio, including older installs
// that predate the installer receipt. Never accept executable paths from the UI.
internal static class SharedDrivers {
    internal const int Pawn=1, Display=2;
    static readonly string pawnExe=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),@"PawnIO\uninstall.exe");
    const string vdd=@"C:\VirtualDisplayDriver";
    const string infHash="2CB2BBF71A3174BC37E5E12BE245EB8B767B6B3AAC0AB2B36DA55CCC61F943B9";
    static bool Matches(string file,string hash) {
        if(!File.Exists(file)||(File.GetAttributes(file)&FileAttributes.ReparsePoint)!=0)return false;
        using(var sha=SHA256.Create())
        using(var stream=File.OpenRead(file))
            return BitConverter.ToString(sha.ComputeHash(stream)).Replace("-","")==hash;
    }
    static bool PawnPresent() {
        return Matches(pawnExe,"1F519A22E47187F70A1379A48CA604981C4FCF694F4E65B734AAA74A9FBA3032")
            && Registry.GetValue(@"HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\PawnIO","DisplayName",null) as string=="PawnIO";
    }

    sealed class Device {
        public string Id,Inf;
    }
    static Device FindDisplay() {
        if(!Directory.Exists(vdd)||(File.GetAttributes(vdd)&FileAttributes.ReparsePoint)!=0 ||
           !Matches(Path.Combine(vdd,"MttVDD.inf"),infHash))return null;
        Device result=null;
        using(var q=new ManagementObjectSearcher("SELECT DeviceID,InfName,HardwareID,DriverProviderName FROM Win32_PnPSignedDriver WHERE DeviceName='Virtual Display Driver'"))
        using(var items=q.Get())foreach(ManagementObject item in items) {
            if(!String.Equals((string)item["HardwareID"],@"Root\MttVDD",StringComparison.OrdinalIgnoreCase))continue;
            if(result!=null || (string)item["DriverProviderName"]!="MikeTheTech")return null;
            var id=(string)item["DeviceID"]??"";
            var inf=(string)item["InfName"]??"";
            if(!Regex.IsMatch(id,@"^ROOT\\DISPLAY\\[0-9A-F]{4}\z",RegexOptions.IgnoreCase)||
               !Regex.IsMatch(inf,@"^oem[0-9]+\.inf\z",RegexOptions.IgnoreCase)||
               !Matches(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Windows),"INF",inf),infHash))return null;
            result=new Device{Id=id,Inf=inf};
        }
        return result;
    }

    internal static int Detect() {
        int flags=0;
        try{if(PawnPresent())flags|=Pawn;}catch(Exception e){Debug.WriteLine(e);}
        try{if(FindDisplay()!=null)flags|=Display;}catch(Exception e){Debug.WriteLine(e);}
        return flags;
    }

    static bool Run(string exe,string args,string name,int retries=2) {
        using(var p=Process.Start(new ProcessStartInfo(exe,args){
            UseShellExecute=false,CreateNoWindow=true,WorkingDirectory=Environment.SystemDirectory
        })) {
            p.WaitForExit();
            if(p.ExitCode==3010)return true;
            if(p.ExitCode==32 && exe==pawnExe) {
                if(!File.Exists(pawnExe))return true;
                if(retries>0) {
                    System.Threading.Thread.Sleep(1500);
                    if(!File.Exists(pawnExe))return true;
                    if(Matches(pawnExe,"1F519A22E47187F70A1379A48CA604981C4FCF694F4E65B734AAA74A9FBA3032"))
                        return Run(exe,args,name,retries-1);
                }
            }
            if(p.ExitCode!=0)throw new IOException(name+" 제거 실패 (코드 "+p.ExitCode+"). Windows를 다시 시작한 후 확인하세요.");
            return false;
        }
    }

    static void CleanDisplayFiles() {
        if(!Directory.Exists(vdd)||(File.GetAttributes(vdd)&FileAttributes.ReparsePoint)!=0)return;
        var names=new[]{"MttVDD.inf","MttVDD.cat","MttVDD.dll","vdd_settings.xml"};
        var hashes=new[]{infHash,"EE3501E3120210E16CF198B57CAC55B23F4AD41A58F597199D99C47D6A5F5AC8",
            "B0E39E6EA01171F1DCA7B047D09100400F40883CE6A4FE1B37EB80AC095D7828",
            "3551A484D342456FA9689D6280C1D70463568D6DDC9A8F1A5FAF8FE3DA12AE3A"};
        for(int i=0;i<names.Length;i++) {
            string file=Path.Combine(vdd,names[i]);
            if(Matches(file,hashes[i])) File.Delete(file);
        }
        if(!Directory.EnumerateFileSystemEntries(vdd).Any())Directory.Delete(vdd);
    }

    internal static bool Remove(int selected) {
        bool reboot=false;
        if((selected&Display)!=0) {
            var device=FindDisplay();
            if(device==null)throw new IOException("가상 디스플레이 드라이버 상태가 바뀌었습니다. 다시 확인하세요.");
            var util=Path.Combine(Environment.SystemDirectory,"pnputil.exe");
            reboot|=Run(util,"/remove-device \""+device.Id+"\"","가상 디스플레이 장치");
            reboot|=Run(util,"/delete-driver "+device.Inf,"가상 디스플레이 패키지");
            CleanDisplayFiles();
        }
        if((selected&Pawn)!=0) {
            if(!PawnPresent())throw new IOException("PawnIO 설치 상태가 바뀌었습니다. 다시 확인하세요.");
            string inf=null;
            using(var q=new ManagementObjectSearcher("SELECT InfName FROM Win32_PnPSignedDriver WHERE DeviceID LIKE 'ROOT%PAWNIO%'"))
            using(var items=q.Get())foreach(ManagementObject item in items) {
                var name=(string)item["InfName"]??"";
                if(Regex.IsMatch(name,@"^oem[0-9]+\.inf\z",RegexOptions.IgnoreCase))inf=name;
            }
            reboot|=Run(pawnExe,"-uninstall -silent","PawnIO");
            if(inf!=null && Matches(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Windows),"INF",inf),
                "7C1C203E13693531243FBEE3CB87D7B79170EAE89F5729B3F41387FE68A54F0B"))
                reboot|=Run(Path.Combine(Environment.SystemDirectory,"pnputil.exe"),"/delete-driver "+inf,"PawnIO 패키지");
            using(var service=Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Services\PawnIO"))
                if(service!=null)reboot=true;
        }
        return reboot;
    }
}
