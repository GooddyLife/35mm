// Horizonte contributors, 2026-12-17. GPL-2.0. Compatibility entry for 0.9.
using System;
using System.Diagnostics;
using System.IO;
class Legacy {
    static int Main() {
        try {
            using (var app = Process.Start(Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"35mm.exe"))) {
                app.WaitForExit();
                return app.ExitCode;
            }
        } catch (Exception) { return 1; }
    }
}
