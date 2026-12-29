using System;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Net;
using System.Security.Cryptography;
using System.Text.RegularExpressions;
using System.Threading;
using System.Web.Script.Serialization;

internal sealed class StudioUpdate
{
    private const string Repository = "jibong614/NKP02-Studio";
    private const string Installer = "NKP02-Studio-Setup.exe";
    private const string Checksums = "SHA256SUMS.txt";
    private const string Latest = "https://api.github.com/repos/" + Repository + "/releases/latest";
    private const string Downloads = "https://github.com/" + Repository + "/releases/download/";

    public sealed class Release
    {
        public string tag_name { get; set; }
        public bool draft { get; set; }
        public bool prerelease { get; set; }
        public Asset[] assets { get; set; }
    }

    public sealed class Asset
    {
        public string name { get; set; }
        public string browser_download_url { get; set; }
        public long size { get; set; }
        public string digest { get; set; }
    }

    private static readonly string UpdateFolder = Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "NKP02 Studio", "updates");

    internal static void CleanDownloads()
    {
        if (!Directory.Exists(UpdateFolder)) return;
        foreach (var directory in Directory.GetDirectories(UpdateFolder))
        {
            Guid id;
            if (!Guid.TryParseExact(Path.GetFileName(directory), "N", out id)) continue;
            if ((File.GetAttributes(directory) & FileAttributes.ReparsePoint) != 0) continue;
            Discard(Path.Combine(directory, Installer));
        }
    }

    private readonly Asset installer;
    private readonly Asset checksums;
    public readonly string Tag;
    public readonly Version Version;
    public long Size { get { return installer.size; } }

    private StudioUpdate(Release release, Version version)
    {
        Tag = release.tag_name;
        Version = version;
        installer = GetAsset(release, Installer, 512L * 1024 * 1024);
        checksums = GetAsset(release, Checksums, 65536);
    }

    private static Asset GetAsset(Release release, string name, long limit)
    {
        var asset = release.assets.Single(a => a.name == name);
        if (asset.browser_download_url != Downloads + release.tag_name + "/" + name ||
            asset.size <= 0 || asset.size > limit)
            throw new InvalidDataException("Invalid release asset");
        return asset;
    }

    internal static StudioUpdate Parse(string json, Version current)
    {
        var release = new JavaScriptSerializer().Deserialize<Release>(json);
        if (release == null || release.draft || release.prerelease ||
            !Regex.IsMatch(release.tag_name ?? "", @"\Av[0-9]+\.[0-9]+\.[0-9]+\z"))
            throw new InvalidDataException("Invalid release");
        var version = new Version(release.tag_name.Substring(1));
        return version > current ? new StudioUpdate(release, version) : null;
    }

    private static HttpWebResponse Open(string url)
    {
        ServicePointManager.SecurityProtocol |= SecurityProtocolType.Tls12;
        var request = (HttpWebRequest)WebRequest.Create(url);
        request.UserAgent = "NKP02-Studio/" + StudioVersion.Number;
        request.Timeout = 15000;
        request.ReadWriteTimeout = 30000;
        request.MaximumAutomaticRedirections = 5;
        request.CachePolicy = new System.Net.Cache.RequestCachePolicy(
            System.Net.Cache.RequestCacheLevel.NoCacheNoStore);
        if (url == Latest) request.Accept = "application/vnd.github+json";
        var response = (HttpWebResponse)request.GetResponse();
        if (response.StatusCode != HttpStatusCode.OK || response.ResponseUri.Scheme != Uri.UriSchemeHttps)
        {
            response.Dispose();
            throw new InvalidDataException("Invalid download response");
        }
        return response;
    }

    internal static StudioUpdate Check()
    {
        try { CleanDownloads(); }
        catch (IOException ex) { StudioLog.Error("update.cleanup", ex); }
        catch (UnauthorizedAccessException ex) { StudioLog.Error("update.cleanup", ex); }
        using (var response = Open(Latest))
        using (var reader = new StreamReader(response.GetResponseStream()))
            return Parse(reader.ReadToEnd(), new Version(StudioVersion.Number));
    }

    private static string Hash(Stream data)
    {
        using (var sha = SHA256.Create())
            return BitConverter.ToString(sha.ComputeHash(data)).Replace("-", "").ToLowerInvariant();
    }

    private static void VerifyDigest(Asset asset, string hash)
    {
        if (!string.IsNullOrEmpty(asset.digest) &&
            !string.Equals(asset.digest, "sha256:" + hash, StringComparison.OrdinalIgnoreCase))
            throw new InvalidDataException("GitHub digest mismatch");
    }

    private string ExpectedHash()
    {
        using (var response = Open(checksums.browser_download_url))
        using (var input = response.GetResponseStream())
        using (var data = new MemoryStream())
        {
            var buffer = new byte[4096];
            int count;
            while ((count = input.Read(buffer, 0, buffer.Length)) > 0)
            {
                if (data.Length + count > checksums.size) throw new InvalidDataException();
                data.Write(buffer, 0, count);
            }
            if (data.Length != checksums.size) throw new InvalidDataException();
            data.Position = 0;
            VerifyDigest(checksums, Hash(data));
            data.Position = 0;
            using (var reader = new StreamReader(data))
            {
                string line;
                while ((line = reader.ReadLine()) != null)
                {
                    var match = Regex.Match(line, @"^([a-fA-F0-9]{64})\s+\*?NKP02-Studio-Setup\.exe$");
                    if (match.Success) return match.Groups[1].Value.ToLowerInvariant();
                }
            }
        }
        throw new InvalidDataException("Installer checksum missing");
    }

    internal void VerifyInstaller(string path, string expected)
    {
        using (var input = File.OpenRead(path))
        {
            if (input.Length != Size) throw new InvalidDataException("Incomplete installer");
            var hash = Hash(input);
            if (hash != expected) throw new InvalidDataException("Installer checksum mismatch");
            VerifyDigest(installer, hash);
        }
        var file = FileVersionInfo.GetVersionInfo(path);
        if (file.ProductName != "NKP02 Studio" || file.ProductVersion != Version.ToString())
            throw new InvalidDataException("Installer version mismatch");
    }

    internal string Download(Action<int> progress, CancellationToken token)
    {
        var expected = ExpectedHash();
        var directory = Path.Combine(UpdateFolder, Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(directory);
        var path = Path.Combine(directory, Installer);
        try
        {
            using (var response = Open(installer.browser_download_url))
            using (var input = response.GetResponseStream())
            using (var output = new FileStream(path, FileMode.CreateNew, FileAccess.Write, FileShare.None))
            {
                var buffer = new byte[128 * 1024];
                int count, last = 0;
                while ((count = input.Read(buffer, 0, buffer.Length)) > 0)
                {
                    token.ThrowIfCancellationRequested();
                    if (output.Length + count > Size) throw new InvalidDataException();
                    output.Write(buffer, 0, count);
                    int percent = (int)(output.Length * 100 / Size);
                    if (percent != last) progress(last = percent);
                }
            }
            VerifyInstaller(path, expected);
            token.ThrowIfCancellationRequested();
            return path;
        }
        catch
        {
            Discard(path);
            throw;
        }
    }

    internal static void Discard(string path)
    {
        try
        {
            File.Delete(path);
            Directory.Delete(Path.GetDirectoryName(path));
        }
        catch (IOException) { }
        catch (UnauthorizedAccessException) { }
    }
}
