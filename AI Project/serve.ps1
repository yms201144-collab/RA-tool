$Prefix = "http://127.0.0.1:8000/"
$Root = Get-Location
$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add($Prefix)
try {
    $Listener.Start()
    Write-Output "Serving $Root at http://localhost:8000/"
    while ($Listener.IsListening) {
        $Context = $Listener.GetContext()
        Start-Job -ScriptBlock {
            param($ctx, $root)
            try {
                $req = $ctx.Request
                $path = $req.Url.LocalPath.TrimStart('/')
                if ([string]::IsNullOrEmpty($path)) { $path = 'index.html' }
                $file = Join-Path $root $path
                if (Test-Path $file) {
                    $bytes = [System.IO.File]::ReadAllBytes($file)
                    $ctx.Response.ContentLength64 = $bytes.Length
                    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
                    $ctx.Response.ContentType = 'text/html'
                    $ctx.Response.OutputStream.Close()
                } else {
                    $ctx.Response.StatusCode = 404
                    $ctx.Response.OutputStream.Close()
                }
            } catch {
                try { $ctx.Response.StatusCode = 500; $ctx.Response.OutputStream.Close() } catch {}
            }
        } -ArgumentList $Context, $Root | Out-Null
    }
} catch {
    Write-Error $_.Exception.Message
} finally {
    if ($Listener) { $Listener.Stop(); $Listener.Close() }
}