using System;
using System.Diagnostics;
using System.ComponentModel;
using System.IO;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace NKP02.SetupBuilder
{
    public partial class Builder : Form
    {
        private readonly string root;
        private readonly string output;

        [STAThread]
        private static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new Builder());
        }

        public Builder()
        {
            InitializeComponent();
            if (LicenseManager.UsageMode == LicenseUsageMode.Designtime) return;
            if (Debugger.IsAttached)
            {
                var desktop = Screen.PrimaryScreen.WorkingArea;
                StartPosition = FormStartPosition.Manual;
                Left = desktop.Right - Width;
                Top = desktop.Top + Math.Max(0, (desktop.Height - Height) / 2);
            }
            var icon = System.Drawing.Icon.ExtractAssociatedIcon(Application.ExecutablePath);
            if (icon != null)
            {
                Icon = icon;
                Disposed += (sender, args) => icon.Dispose();
            }
            Text = "NKP02 Studio " + StudioVersion.Label + " · 설치 파일 제작";
            root = FindRoot();
            if (root == null)
            {
                build.Enabled = open.Enabled = false;
                status.Text = "프로젝트 폴더에서 build.ps1을 찾을 수 없습니다.";
                return;
            }

            output = Path.Combine(root, "dist", "NKP02-Studio-Setup.exe");
            status.Text = "현재 소스로 설치 파일을 만듭니다.";
            log.Text = output;
            open.Enabled = File.Exists(output);
            FormClosing += (sender, args) => { if (root != null && !build.Enabled) args.Cancel = true; };
        }

        private void OpenClick(object sender, EventArgs args)
        {
            try { Process.Start("explorer.exe", "/select,\"" + output + "\""); }
            catch (Exception error) { status.Text = error.Message; }
        }

        private static string FindRoot()
        {
            for (var folder = new FileInfo(typeof(Builder).Assembly.Location).Directory;
                 folder != null; folder = folder.Parent)
            {
                if (File.Exists(Path.Combine(folder.FullName, "build.ps1")) &&
                    File.Exists(Path.Combine(folder.FullName, "NKP02-Studio.csproj")))
                    return folder.FullName;
            }
            return null;
        }

        private async void BuildClick(object sender, EventArgs args)
        {
            build.Enabled = open.Enabled = false;
            status.Text = "설치 파일을 만드는 중입니다…";
            log.Clear();
            try
            {
                log.Text = await Task.Run(RunScript);
                var file = new FileInfo(output);
                if (!file.Exists || file.Length == 0)
                    throw new IOException("설치 파일이 생성되지 않았습니다.");
                status.Text = string.Format("제작 완료 · {0:N2} MB", file.Length / 1048576.0);
                log.AppendText(Environment.NewLine + output);
                open.Enabled = true;
            }
            catch (Exception error)
            {
                status.Text = "제작 실패 · 아래 오류를 확인하세요.";
                log.Text = error.Message;
            }
            finally
            {
                build.Enabled = true;
            }
        }

        private string RunScript()
        {
            var info = new ProcessStartInfo {
                FileName = Path.Combine(Environment.SystemDirectory, @"WindowsPowerShell\v1.0\powershell.exe"),
                Arguments = "-NoProfile -NonInteractive -ExecutionPolicy Bypass -File \"build.ps1\"",
                WorkingDirectory = root,
                UseShellExecute = false,
                CreateNoWindow = true,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                StandardOutputEncoding = Encoding.UTF8,
                StandardErrorEncoding = Encoding.UTF8
            };
            using (var process = Process.Start(info))
            {
                var stdout = process.StandardOutput.ReadToEndAsync();
                var stderr = process.StandardError.ReadToEndAsync();
                process.WaitForExit();
                var messages = stdout.Result + stderr.Result;
                if (process.ExitCode != 0)
                    throw new InvalidOperationException("종료 코드 " + process.ExitCode + Environment.NewLine + messages);
                return messages;
            }
        }
    }
}
