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
            if(task.State==4) task.Stop(0);
            root.DeleteTask(name,0);
            if(!Directory.Exists(dir))continue;
            if((File.GetAttributes(parent)&FileAttributes.ReparsePoint)!=0 ||
               (File.GetAttributes(dir)&FileAttributes.ReparsePoint)!=0)continue;
            // Defer shared directory cleanup until both tasks have stopped.
            roots.Add(dir);
        }
    }
    static readonly System.Collections.Generic.HashSet<string> roots=new System.Collections.Generic.HashSet<string>();
    static void CleanTools() {
        RemoveTasks();
        foreach(string dir in roots) {
            for(int n=0;n<10;n++) {
                try {Directory.Delete(dir,true);break;}
                catch(IOException) {if(n==9)throw;System.Threading.Thread.Sleep(300);}
            }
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
            if(args.Length==2&&args[0]=="--tasks"&&args[1]==Integration.Sid) {CleanTools();return 0;}
            if(MessageBox.Show("NKP02 Studio와 바로가기, 로그인 시작 및 측정 작업을 제거할까요?\n개인 설정과 공용 드라이버는 유지됩니다.",Integration.Name,
                MessageBoxButtons.YesNo,MessageBoxIcon.Question,MessageBoxDefaultButton.Button2)!=DialogResult.Yes)return 0;
            Integration.WithStudioClosed(delegate {
                if(kinds.Any(k=>File.Exists(Path.Combine(home,k+".id")))) {
                    using(var p=Process.Start(new ProcessStartInfo(Application.ExecutablePath,"--tasks "+Integration.Sid){Verb="runas",UseShellExecute=true})) {
                        p.WaitForExit();
                        if(p.ExitCode!=0)throw new Exception("측정 작업 제거를 완료하지 못했습니다.");
                    }
                }
                RemoveFiles();
            });
            MessageBox.Show("NKP02 Studio를 제거했습니다.",Integration.Name);
            return 0;
        }catch(Exception e){MessageBox.Show(e.Message,Integration.Name);return 1;}
    }
}
