using System;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Windows.Forms;
using Microsoft.Win32;

class RemoveStudio {
    static readonly string home=Integration.Home;
    static readonly string[] kinds={"Hardware","FPS"};

    // Limit removal to the two Studio actions under a Studio-created GUID directory.
    static void RemoveTasks() {
        dynamic scheduler=Activator.CreateInstance(Type.GetTypeFromProgID("Schedule.Service"));
        scheduler.Connect();
        dynamic root=scheduler.GetFolder(@"\");
        string parent=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),Integration.Name);
        foreach(string kind in kinds) {
            string name=Integration.TaskName(kind);
            dynamic task;
            try {task=root.GetTask(name);}
            catch(FileNotFoundException) {continue;}
            catch(System.Runtime.InteropServices.COMException e) {if(e.ErrorCode==unchecked((int)0x80070002))continue;throw;}
            dynamic action=task.Definition.Actions[1];
            string exe=action.Path;
            string dir=Path.GetDirectoryName(exe);
            if(kind=="Hardware")dir=Path.GetDirectoryName(dir);
            Guid id;
            if(!Guid.TryParseExact(Path.GetFileName(dir),"N",out id) ||
               !String.Equals(Path.GetDirectoryName(dir),parent,StringComparison.OrdinalIgnoreCase) ||
               !String.Equals(exe,Path.Combine(dir,kind=="Hardware"?@"hw\Hardware.exe":"FpsBridge.exe"),StringComparison.OrdinalIgnoreCase) ||
               (string)action.Arguments!=Integration.Id(kind))continue;
            // The sensor pipe closes with Studio, but its helper can still be
            // releasing mapped DLLs when Task Scheduler reports it as stopped.
            WaitForHelper(exe,3000);
            if(task.State==4) task.Stop(0);
            if(!WaitForHelper(exe,12000))
                throw new IOException(kind+" 도구가 종료되지 않았습니다. 잠시 후 다시 시도하세요.");
            root.DeleteTask(name,0);
            if(!Directory.Exists(dir))continue;
            if((File.GetAttributes(parent)&FileAttributes.ReparsePoint)!=0 ||
               (File.GetAttributes(dir)&FileAttributes.ReparsePoint)!=0)continue;
            // Defer shared directory cleanup until both tasks have stopped.
            roots.Add(dir);
        }
    }
    static readonly System.Collections.Generic.HashSet<string> roots=new System.Collections.Generic.HashSet<string>();
    static bool WaitForHelper(string exe,int timeout) {
        foreach(var p in Process.GetProcessesByName(Path.GetFileNameWithoutExtension(exe)))using(p) {
            try {
                if(!p.HasExited && String.Equals(p.MainModule.FileName,exe,StringComparison.OrdinalIgnoreCase)
                   && !p.WaitForExit(timeout))return false;
            }catch(InvalidOperationException){if(!p.HasExited)throw;}
            catch(System.ComponentModel.Win32Exception){if(!p.HasExited)throw;}
        }
        return true;
    }
    static void CleanTools() {
        RemoveTasks();
        foreach(string dir in roots) DeleteToolDirectory(dir);
    }
    static void DeleteToolDirectory(string dir) {
        for(int n=0;n<10;n++) {
            try {Directory.Delete(dir,true);break;}
            catch(DirectoryNotFoundException) {break;}
            catch(UnauthorizedAccessException) {if(n==9)throw;}
            catch(IOException) {if(n==9)throw;}
            System.Threading.Thread.Sleep(500);
        }
    }

    static void RemoveFiles() {
        if((File.GetAttributes(home)&FileAttributes.ReparsePoint)!=0)throw new IOException("설치 폴더 경로를 확인하세요.");
        using(var reader=new StreamReader(typeof(RemoveStudio).Assembly.GetManifestResourceStream("files"))) {
            string line;
            while((line=reader.ReadLine())!=null) {
                var path=Path.Combine(home,line);
                var directory=Path.GetDirectoryName(path);
                for(var d=directory;d!=home;d=Path.GetDirectoryName(d))
                    if(Directory.Exists(d)&&(File.GetAttributes(d)&FileAttributes.ReparsePoint)!=0)
                        throw new IOException("연결된 폴더를 확인하세요. "+d);
                if(File.Exists(path)) File.Delete(path);
                while(directory!=home && Directory.Exists(directory)&&!Directory.EnumerateFileSystemEntries(directory).Any()) {
                    Directory.Delete(directory);
                    directory=Path.GetDirectoryName(directory);
                }
            }
        }
        Integration.Links(false);
        using(var key=Registry.CurrentUser.OpenSubKey(Integration.Startup,true))
            if(key!=null)key.DeleteValue(Integration.Name,false);
        var self=Path.Combine(home,"Uninstall.exe");
        var temp=Directory.CreateDirectory(Path.Combine(Path.GetDirectoryName(home),"Temp"));
        if(File.Exists(self))File.Move(self,Path.Combine(temp.FullName,Guid.NewGuid().ToString("N")+".tmp"));
        Registry.CurrentUser.DeleteSubKeyTree(Integration.Entry,false);
        if(!Directory.EnumerateFileSystemEntries(home).Any()) Directory.Delete(home);
    }

    [STAThread] static int Main(string[] args) {
        try {
            int selected;
            if(args.Length==3&&args[0]=="--tasks"&&args[1]==Integration.Sid&&
               int.TryParse(args[2],out selected)&&selected>=0&&selected<=3) {
                CleanTools();
                return SharedDrivers.Remove(selected)?3010:0;
            }
            if(args.Length!=0)return 1;
            Application.EnableVisualStyles();
            using(var form=new RemovalOptions(SharedDrivers.Detect())){
                if(form.ShowDialog()!=DialogResult.OK)return 0;
                selected=form.Selection;
            }
            bool reboot=false;
            Integration.WithStudioClosed(delegate {
                if(selected!=0||kinds.Any(k=>File.Exists(Path.Combine(home,k+".id")))) {
                    using(var p=Process.Start(new ProcessStartInfo(Application.ExecutablePath,"--tasks "+Integration.Sid+" "+selected){Verb="runas",UseShellExecute=true})) {
                        p.WaitForExit();
                        reboot=p.ExitCode==3010;
                        if(!reboot&&p.ExitCode!=0)throw new Exception("추가 구성 요소를 모두 제거하지 못해 Studio 파일을 유지했습니다. 다시 시도하세요.");
                    }
                }
                RemoveFiles();
            });
            MessageBox.Show("NKP02 Studio를 제거했습니다."+(reboot?"\n드라이버 제거를 마치려면 Windows를 다시 시작하세요.":""),Integration.Name);
            return 0;
        }catch(Exception e){MessageBox.Show(e.Message,Integration.Name);return 1;}
    }
}
