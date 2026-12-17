using System.Diagnostics;
using System.Net;
using System.Runtime.InteropServices;
using Microsoft.AspNetCore.StaticFiles;
using Microsoft.Extensions.FileProviders;

const int port = 11470;
const string origin = "localhost:11470";
const string webUi = "--webui-url=http://" + origin + "/cinema.html";

try
{
    using var launcher = new Mutex(true, @"Local\StremioHorizonteWindows", out var ownsLauncher);
    if (!ownsLauncher)
        return Native.Error(Localized.Get(6));

    var root = Path.Combine(AppContext.BaseDirectory, "stremio-cinema-web");
    var shell = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
        "Programs", "Stremio", "stremio-shell-ng.exe");

    if (!File.Exists(shell))
        return Native.Error(Localized.Get(7));

    foreach (var name in new[] { "index.html", "cinema.css", "cinema.js", "35mm.mp4" })
    {
        if (!File.Exists(Path.Combine(root, name)))
            return Native.Error(Localized.Get(8));
    }

    var running = Process.GetProcessesByName("stremio-shell-ng");
    foreach (var instance in running) instance.Dispose();
    if (running.Length > 0)
        return Native.Error(Localized.Get(9));

    var html = File.ReadAllText(Path.Combine(root, "index.html"));
    const string version = "35mm-win-130";
    const string startup = """
        <style>
          html,body{background:#09090b}
          #film35-startup{position:fixed;inset:0;z-index:10002;display:grid;place-content:center;
            justify-items:center;gap:25px;background:radial-gradient(ellipse at center,#2c190f,#09090b 62%);color:#fff}
          #film35-startup img{width:min(42vw,280px);height:auto}
          #film35-startup i{width:72px;height:2px;background:#3c291e;overflow:hidden}
          #film35-startup i::after{content:'';display:block;width:40%;height:100%;background:#ffb675;animation:hz-load 1.2s ease-in-out infinite alternate}
          @keyframes hz-load{to{transform:translateX(150%)}}
          @media(prefers-reduced-motion:reduce){#film35-startup i::after{animation:none;width:100%}}
        </style>
        """;
    html = html.Replace("hz-lang.js\"", $"hz-lang.js?v={version}\"")
        .Replace("/scripts/main.js\"", $"/scripts/main.js?v={version}\"")
        .Replace("/styles/main.css\"", $"/styles/main.css?v={version}\"")
        .Replace("</body>", $"<script src=\"cinema.js?v={version}\"></script></body>")
        .Replace("</head>", $"{startup}<link rel=\"icon\" href=\"cinema.ico\"><link rel=\"stylesheet\" href=\"cinema.css?v={version}\"></head>")
        .Replace("<body>", $"""<body><div id="film35-startup" role="status" aria-label="Carregando o 35mm"><img src="35mm.svg" alt="35mm"><i aria-hidden="true"></i></div>""");

    var builder = WebApplication.CreateSlimBuilder(new WebApplicationOptions { Args = [], ContentRootPath = AppContext.BaseDirectory });
    builder.Logging.ClearProviders();
    builder.WebHost.ConfigureKestrel(server =>
    {
        server.Listen(IPAddress.IPv6Loopback, port);
        server.AddServerHeader = false;
    });

    await using var app = builder.Build();
    using var files = new PhysicalFileProvider(root);
    var contentTypes = new FileExtensionContentTypeProvider();
    contentTypes.Mappings[".wasm"] = "application/wasm";
    contentTypes.Mappings[".webmanifest"] = "application/manifest+json";

    app.Use(async (context, next) =>
    {
        if (!string.Equals(context.Request.Host.Value, origin, StringComparison.OrdinalIgnoreCase) && !(context.Request.Host.Value == "[::1]:11470" && context.Request.Path == "/35mm.mp4"))
        {
            context.Response.StatusCode = 403;
            return;
        }
        context.Response.Headers["X-Content-Type-Options"] = "nosniff";
        context.Response.Headers.CacheControl = "no-cache";
        await next(context);
    });
    app.UseStaticFiles(new StaticFileOptions { FileProvider = files, ContentTypeProvider = contentTypes });
    app.MapMethods("/cinema.html", ["GET", "HEAD"], (HttpContext context) =>
    {
        context.Response.Headers.CacheControl = "no-store";
        return Results.Content(html, "text/html; charset=utf-8");
    });

    app.MapGet("/35mm/tv/br", (Func<HttpContext, Task<IResult>>)BrazilGuide.Read);
    await app.StartAsync();
    try
    {
        var start = new ProcessStartInfo(shell) { UseShellExecute = false, WorkingDirectory = Path.GetDirectoryName(shell)! };
        start.ArgumentList.Add(webUi);
        start.ArgumentList.Add("--no-splash");
        start.Environment["WEBVIEW2_DEFAULT_BACKGROUND_COLOR"] = "FF09090B";
        using var stremio = Process.Start(start) ?? throw new InvalidOperationException(Localized.Get(10));
        await Native.SetWindowIconAsync(stremio, Path.Combine(root, "cinema.ico"));
        Native.UpgradeShortcut();
        await stremio.WaitForExitAsync();
        return stremio.ExitCode;
    }
    finally
    {
        await app.StopAsync();
    }
}
catch (Exception error)
{
    return Native.Error($"{Localized.Get(11)}\n\n{error.Message}");
}

internal static class Native
{
    [DllImport("user32.dll", EntryPoint = "LoadImageW", CharSet = CharSet.Unicode)]
    private static extern IntPtr LoadImage(IntPtr instance, string path, uint type, int width, int height, uint flags);

    [DllImport("user32.dll", EntryPoint = "PostMessageW")]
    private static extern bool PostMessage(IntPtr window, uint message, IntPtr wParam, IntPtr lParam);

    public static async Task SetWindowIconAsync(Process process, string path)
    {
        const uint setIcon = 0x80;
        const uint loadFromFile = 0x10;
        const uint imageIcon = 1;
        var small = LoadImage(IntPtr.Zero, path, imageIcon, 16, 16, loadFromFile);
        var large = LoadImage(IntPtr.Zero, path, imageIcon, 48, 48, loadFromFile);

        for (var attempt = 0; attempt < 150; attempt++)
        {
            process.Refresh();
            if (process.HasExited) return;
            var window = process.MainWindowHandle;
            if (window != IntPtr.Zero)
            {
                if (small != IntPtr.Zero) PostMessage(window, setIcon, IntPtr.Zero, small);
                if (large != IntPtr.Zero) PostMessage(window, setIcon, new IntPtr(1), large);
                return;
            }
            await Task.Delay(100);
        }
    }

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    private static extern int MessageBox(IntPtr window, string text, string caption, uint options);

    // Only upgrade our own shortcuts. Older updaters must retain their --launch target.
    public static void UpgradeShortcut()
    {
        try
        {
            var programs = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs");
            var install = Directory.GetParent(Path.TrimEndingDirectorySeparator(AppContext.BaseDirectory))?.FullName;
            if (!string.Equals(install, Path.Combine(programs, "Horizonte"), StringComparison.OrdinalIgnoreCase)) return;
            var desktop = Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
            var dest = Path.Combine(desktop, "35mm.lnk");
            dynamic shell = Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell")!)!;
            foreach (var filename in new[] { "35mm.lnk", "Horizonte.lnk", "Stremio Horizonte.lnk" })
            {
                var path = Path.Combine(desktop, filename);
                if (!File.Exists(path)) continue;
                dynamic link = shell.CreateShortcut(path);
                if (!string.Equals((string)link.TargetPath, Path.Combine(install!, "Horizonte-Setup.exe"), StringComparison.OrdinalIgnoreCase)
                    || (string)link.Arguments != "--launch") continue;
                if (path != dest && File.Exists(dest)) continue;
                link.Description = "35mm";
                link.IconLocation = Path.Combine(AppContext.BaseDirectory, "35mm.exe") + ",0";
                link.Save();
                if (path != dest) File.Move(path, dest);
                break;
            }
        }
        catch(Exception e) { Debug.WriteLine(e.Message); }
    }

    public static int Error(string message)
    {
        MessageBox(IntPtr.Zero, message, "35mm", 0x30);
        return 1;
    }
}
/* Modified by Horizonte contributors, 2026-12-17. See NOTICES.md. */
