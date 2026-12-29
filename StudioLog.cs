using System;
using System.Diagnostics;
using System.IO;
using System.Text;
using System.Windows.Forms;

internal static class StudioLog
{
    internal static readonly string PathName = Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
        "NKP02 Studio", "logs", "studio.log");
    private static readonly object Lock = new object();
    private static readonly int Pid = Process.GetCurrentProcess().Id;
    private static readonly UTF8Encoding Utf8 = new UTF8Encoding(false);
    private const long MaxSize = 1024 * 1024;
    private static string lastError;
    private static DateTime lastErrorTime;

    internal static void Start(bool tray)
    {
        AppDomain.CurrentDomain.UnhandledException += (sender, args) =>
            Error("unhandled terminating=" + args.IsTerminating, args.ExceptionObject as Exception);
        Application.ThreadException += (sender, args) => Error("ui.exception", args.Exception);
        System.Threading.Tasks.TaskScheduler.UnobservedTaskException +=
            (sender, args) => Error("task.unobserved", args.Exception);
        try
        {
            Directory.CreateDirectory(Path.GetDirectoryName(PathName));
            if (File.Exists(PathName))
            {
                using (var input = File.OpenRead(PathName))
                {
                    input.Position = Math.Max(0, input.Length - 4096);
                    using (var reader = new StreamReader(input))
                    {
                        var previous = reader.ReadToEnd().TrimEnd();
                        if (previous.Length > 0 && !previous.EndsWith(" session.end", StringComparison.Ordinal))
                            Write("previous session missing end marker");
                    }
                }
            }
        }
        catch (Exception ex) { Debug.WriteLine(ex); }
        Write("session.start mode=" + (tray ? "tray" : "window"));
    }

    internal static void Error(string context, Exception error)
    {
        var info = new StringBuilder(context);
        for (var cause = error; cause != null; cause = cause.InnerException)
        {
            info.Append(" ").Append(cause.GetType().FullName);
            info.Append(" 0x").Append(cause.HResult.ToString("X8"));
            if (!string.IsNullOrEmpty(cause.StackTrace))
                info.Append(" ").Append(cause.StackTrace.Replace("\r", "").Replace("\n", " | "));
        }
        lock (Lock)
        {
            var line = info.ToString();
            if (lastError == line && DateTime.UtcNow - lastErrorTime < TimeSpan.FromSeconds(30)) return;
            lastError = line;
            lastErrorTime = DateTime.UtcNow;
            Write(line);
        }
    }

    internal static void Write(string message)
    {
        lock (Lock)
        {
            try
            {
                if (File.Exists(PathName) && new FileInfo(PathName).Length >= MaxSize)
                {
                    string backup = PathName + ".1";
                    File.Delete(backup);
                    File.Move(PathName, backup);
                }
                string line = DateTimeOffset.Now.ToString("yyyy-MM-dd HH:mm:ss.fff zzz") +
                    " " + StudioVersion.Label + " pid=" + Pid + " " + message;
                File.AppendAllText(PathName, line + Environment.NewLine, Utf8);
            }
            catch (Exception ex) { Debug.WriteLine(ex); }
        }
    }
}
