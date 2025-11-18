$Root = 'C:\Users\moham\Desktop\auto pilot 2'
$prefix = 'http://localhost:8000/'
$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add($prefix)
try {
    $Listener.Start()
    Write-Output "Serving $Root at $prefix"
    while ($Listener.IsListening) {
        $Context = $Listener.GetContext()
        $req = $Context.Request
        $path = $req.Url.AbsolutePath.TrimStart('/')
        if ($path -eq '') { $path = 'index.html' }
        $file = Join-Path $Root $path
        if (Test-Path $file) {
            $bytes = [System.IO.File]::ReadAllBytes($file)
            $ctype = switch -Regex ($file) {
                '\.css$' { 'text/css' }
                '\.js$'  { 'application/javascript' }
                '\.html$' { 'text/html' }
                default { 'application/octet-stream' }
            }
            $Context.Response.ContentType = $ctype
            $Context.Response.ContentLength64 = $bytes.Length
            $Context.Response.OutputStream.Write($bytes,0,$bytes.Length)
        } else {
            $Context.Response.StatusCode = 404
            $resp = [System.Text.Encoding]::UTF8.GetBytes('Not found')
            $Context.Response.OutputStream.Write($resp,0,$resp.Length)
        }
        $Context.Response.OutputStream.Close()
    }
} finally {
    $Listener.Stop()
    $Listener.Close()
}
