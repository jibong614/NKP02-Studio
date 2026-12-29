using System;
using System.Diagnostics;
using System.IO;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;

partial class App
{
    private StudioUpdate availableUpdate;
    private string updateState = "idle";
    private readonly CancellationTokenSource updateCancellation = new CancellationTokenSource();
    private bool updateBusy;
    private bool updateNotice;
    private bool initialUpdateCheck;

    private bool InstalledCopy
    {
        get
        {
            var installed = Path.Combine(Environment.GetFolderPath(
                Environment.SpecialFolder.LocalApplicationData), "NKP02 Studio", "Studio.exe");
            return string.Equals(Application.ExecutablePath, installed, StringComparison.OrdinalIgnoreCase);
        }
    }

    private void ShowUpdateState(string state, int progress = 0)
    {
        if (closing) return;
        updateState = state;
        Post("update|" + state + "|" + (availableUpdate == null ? "" : availableUpdate.Tag) + "|" + progress);
    }

    private async void CheckForUpdates()
    {
        if (updateBusy || closing) return;
        if (!InstalledCopy)
        {
            ShowUpdateState("development");
            return;
        }
        updateBusy = true;
        availableUpdate = null;
        ShowUpdateState("checking");
        try
        {
            var update = await Task.Run(() => StudioUpdate.Check());
            if (closing) return;
            availableUpdate = update;
            if (update == null)
            {
                ShowUpdateState("current");
                return;
            }
            StudioLog.Write("update.available " + update.Tag);
            ShowUpdateState("available");
            if (!Visible || WindowState == FormWindowState.Minimized)
            {
                updateNotice = true;
                tray.ShowBalloonTip(10000, "NKP02 Studio " + update.Tag,
                    StudioLanguage.Text("새 버전이 있습니다. 눌러서 업데이트하세요.",
                        "A new version is available. Click to update.",
                        "新しいバージョンがあります。クリックして更新してください。",
                        "有新版本可用。点击更新。"), ToolTipIcon.Info);
            }
        }
        catch (Exception ex)
        {
            StudioLog.Error("update.check", ex);
            ShowUpdateState("failed");
        }
        finally { updateBusy = false; }
    }

    private async void InstallUpdate()
    {
        if (closing || updateBusy || availableUpdate == null || !InstalledCopy) return;
        updateBusy = true;
        var update = availableUpdate;
        var token = updateCancellation.Token;
        string path = null;
        ShowUpdateState("downloading");
        try
        {
            IProgress<int> progress = new Progress<int>(value =>
            {
                if (updateState == "downloading") ShowUpdateState("downloading", value);
            });
            path = await Task.Run(() => update.Download(
                progress.Report, token));
            if (closing) return;
            ShowUpdateState("installing");
            bool hidden = !Visible || WindowState == FormWindowState.Minimized;
            var args = "--apply-update " + Process.GetCurrentProcess().Id + (hidden ? " tray" : " window");
            var start = new ProcessStartInfo(path, args) { UseShellExecute = false };
            using (var installer = Process.Start(start))
            {
                if (installer == null) throw new IOException("Installer did not start");
            }
            path = null;
            StudioLog.Write("update.install " + update.Tag);
            ExitStudio("update");
        }
        catch (Exception ex)
        {
            if (closing) return;
            StudioLog.Error("update.install", ex);
            ShowUpdateState(ex is InvalidDataException ? "invalid" : "downloadFailed");
        }
        finally
        {
            if (path != null) StudioUpdate.Discard(path);
            updateBusy = false;
        }
    }
}
