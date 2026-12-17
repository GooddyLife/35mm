using System.Net;
using System.Text.RegularExpressions;

internal static class BrazilGuide
{
    static readonly HttpClient Client = new(new HttpClientHandler { AllowAutoRedirect = false })
        { Timeout = TimeSpan.FromSeconds(7), MaxResponseContentBufferSize = 3_000_000 };
    static readonly Regex Listing = new(
        @"<span>(Ao vivo|A seguir)</span>\s*<span\s+class=""date-display-single"">(\d{2}:\d{2})</span>\s*<span class=""nmPrograma"">\s*(?:<a [^>]+>)?([^<]+)",
        RegexOptions.IgnoreCase, TimeSpan.FromMilliseconds(250));
    internal static async Task<IResult> Read(HttpContext context)
    {
        try
        {
            var body = await Client.GetStringAsync("https://tvbrasil.ebc.com.br/", context.RequestAborted);
            var rows = Listing.Matches(body).Take(2).Select(m => new {
                label=m.Groups[1].Value, time=m.Groups[2].Value, title=WebUtility.HtmlDecode(m.Groups[3].Value.Trim())
            }).ToArray();
            return rows.Length>0 ? Results.Json(rows) : Results.StatusCode(502);
        }
        catch (Exception e) when (e is HttpRequestException or OperationCanceledException or RegexMatchTimeoutException)
        { return Results.StatusCode(503); }
    }
}
/* Modified by Horizonte contributors, 2026-12-17. See NOTICES.md. */
