using System.Diagnostics;
using System.IO.Compression;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text.Json;

internal class Program
{
    const string Package = "35mm-win-x64.zip";
    const string Exe = "35mm.exe";
    // A GitHub rename must not change the source of updates.
    const string Feed = "https://api.github.com/repositories/1500051022/releases/latest";
    static readonly Version Bundled = new("1.3.0");
    static string Root = InstallRoot();
    static string InstallRoot()
    {
        var programs = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs");
        var legacy = Path.Combine(programs, "Horizonte");
        var current = Path.Combine(programs, "35mm");
        return !Directory.Exists(current) && File.Exists(Path.Combine(legacy, "Horizonte-Setup.exe")) ? legacy : current;
    }
    static string Folder(Version version) => Path.Combine(Root, version.ToString());
    static string Entry(Version version) => Path.Combine(Folder(version), Exe);

    [DllImport("user32.dll", CharSet=CharSet.Unicode)]
    static extern int MessageBox(IntPtr hwnd, string text, string title, uint type);
    static bool Ask(string text) => MessageBox(IntPtr.Zero, text, "35mm", 0x24)==6;

    static void Extract(Stream archive, Version version)
    {
        var dir = Path.Combine(Root, Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(dir);
        try
        {
            using var zip = new ZipArchive(archive, ZipArchiveMode.Read, true);
            if (zip.Entries.Count>3000 || zip.Entries.Sum(e=>e.Length)>1024L*1024*1024)
                throw new InvalidDataException(Localized.Get(3));
            zip.ExtractToDirectory(dir);
            foreach (var item in new[]{Exe,"LICENSE.md","stremio-cinema-web/index.html","stremio-cinema-web/cinema.css","stremio-cinema-web/35mm.mp4"})
                if (!File.Exists(Path.Combine(dir,item))) throw new InvalidDataException(Localized.Get(4));
            if(Directory.Exists(Folder(version)))
                Directory.Move(Folder(version),Path.Combine(Root,"previous-"+Guid.NewGuid().ToString("N")));
            Directory.Move(dir,Folder(version));
        }
        finally { if(Directory.Exists(dir))Directory.Delete(dir,true); }
    }

    static Version Current()
    {
        var file = Path.Combine(Root,"current.txt");
        return File.Exists(file) && Version.TryParse(File.ReadAllText(file),out var v) && v>=Bundled && File.Exists(Entry(v)) ? v : Bundled;
    }

    static Version? Update(Version installed)
    {
        using var http=new HttpClient { Timeout=TimeSpan.FromSeconds(10) };
        http.DefaultRequestHeaders.UserAgent.ParseAdd("35mm/"+installed);
        using var document=JsonDocument.Parse(http.GetStringAsync(Feed).GetAwaiter().GetResult());
        var release=document.RootElement;
        var tag=release.GetProperty("tag_name").GetString();
        if(tag==null || !Version.TryParse(tag.TrimStart('v'),out var version) || version<=installed || tag!="v"+version)return null;
        var asset=release.GetProperty("assets").EnumerateArray().First(a=>a.GetProperty("name").GetString()==Package);
        var digest=asset.GetProperty("digest").GetString();
        if (!Uri.TryCreate(asset.GetProperty("browser_download_url").GetString(), UriKind.Absolute, out var url)
            || url.Scheme != "https" || url.Host != "github.com" || !url.IsDefaultPort
            || !url.AbsolutePath.StartsWith("/GooddyLife/",StringComparison.OrdinalIgnoreCase)
            || !url.AbsolutePath.EndsWith("/releases/download/"+tag+"/"+Package,StringComparison.Ordinal)) return null;
        if(digest==null || !digest.StartsWith("sha256:"))return null;
        var path=Path.Combine(Root,Guid.NewGuid()+".zip");
        try
        {
            using var download=new HttpClient { Timeout=TimeSpan.FromMinutes(3) };
            using var file=new FileStream(path, FileMode.CreateNew,FileAccess.ReadWrite,FileShare.None);
            using var source=download.GetStreamAsync(url).GetAwaiter().GetResult();
            source.CopyTo(file);
            file.Position=0;
            if(!Convert.ToHexString(SHA256.HashData(file)).Equals(digest[7..],StringComparison.OrdinalIgnoreCase))
                throw new InvalidDataException(Localized.Get(5));
            file.Position=0;
            Extract(file,version);
            return version;
        }
        finally {File.Delete(path);}
    }

    [STAThread]
    static int Main(string[] args)
    {
        bool test=args.Length==2 && args[0]=="--test";
        try
        {
            if(test)Root=Path.GetFullPath(args[1]);
            using var mutex=new Mutex(true,@"Local\HorizonteSetup",out var owned);
            if(!owned)return 2;
            bool launch=args.Contains("--launch");
            if(!test&&!launch&&!Ask(Localized.Get(0)))return 0;
            Directory.CreateDirectory(Root);
            if(!File.Exists(Entry(Bundled))){
                using var zip=Assembly.GetExecutingAssembly().GetManifestResourceStream("package.zip")!;
                Extract(zip,Bundled);
            }
            if(test)return File.Exists(Entry(Current()))?0:1;
            var auto=Path.Combine(Root,"automatic");
            var current=Current();
            if(!launch){
                var bootstrap=Path.Combine(Root,"35mm-Setup.exe");
                if(!string.Equals(Environment.ProcessPath,bootstrap,StringComparison.OrdinalIgnoreCase))
                    File.Copy(Environment.ProcessPath!,bootstrap,true);
                dynamic shell=Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell")!)!;
                var desktop=Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
                var destination=Path.Combine(desktop,"35mm.lnk");
                foreach(var old in new[]{"Horizonte.lnk", "Stremio Horizonte.lnk"}){
                    var path=Path.Combine(desktop,old);
                    if (!File.Exists(path) || File.Exists(destination)) continue;
                    dynamic previous=shell.CreateShortcut(path);
                    if (string.Equals((string)previous.TargetPath,Path.Combine(Root,"Horizonte-Setup.exe"),StringComparison.OrdinalIgnoreCase)
                        && (string)previous.Arguments=="--launch") File.Move(path,destination);
                }
                dynamic shortcut=shell.CreateShortcut(destination);
                shortcut.Description="35mm";
                shortcut.TargetPath=bootstrap;
                shortcut.Arguments="--launch";
                shortcut.WorkingDirectory=Root;
                shortcut.IconLocation=bootstrap+",0";
                shortcut.Save();
                if(Ask(Localized.Get(1)+"\n\nGitHub · GooddyLife / 35mm")) File.WriteAllText(auto,"yes");
                else File.Delete(auto);
                if(!Ask(Localized.Get(2)))return 0;
            }
            Version? next=null;
            if(launch && File.Exists(auto) && Process.GetProcessesByName("stremio-shell-ng").Length==0){
                try {next=Update(current);}
                catch(Exception e){File.WriteAllText(Path.Combine(Root,"update.log"),DateTime.UtcNow+" "+e.GetType().Name);}
            }
            if(next!=null){
                try{
                    using var trial=Process.Start(Entry(next))!;
                    if(!trial.WaitForExit(15000)){
                        File.WriteAllText(Path.Combine(Root,"current.txt"),next.ToString());
                        return 0;
                    }
                    if(trial.ExitCode==0)return 0;
                }catch(Exception){/* Keep the previous selection on launch failure. */}
            }
            Process.Start(Entry(current));
            return 0;
        }catch(Exception e){
            if(!test)MessageBox(IntPtr.Zero,e.Message,"35mm",16);
            return 1;
        }
    }
}
/* Modified by Horizonte contributors, 2026-12-17. See NOTICES.md. */
