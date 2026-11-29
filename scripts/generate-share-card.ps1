# Rebuild the code-drawn share card on Windows: powershell -File scripts/generate-share-card.ps1
Add-Type -AssemblyName System.Drawing
$bitmap = New-Object System.Drawing.Bitmap 1200,630
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$graphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#111210'))
$white = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#f3f2e9'))
$orange = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#ff794f'))
$muted = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#a5a69a'))
$pen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(100,255,121,79)),1
for ($j=0; $j -lt 38; $j++) {
  $previous = $null
  for ($i=0; $i -le 70; $i++) {
    $a=$i/70*2*[Math]::PI; $b=$j/38*2*[Math]::PI
    $x=(1+.37*[Math]::Cos($b))*[Math]::Cos($a)
    $y=(1+.37*[Math]::Cos($b))*[Math]::Sin($a)
    $z=.37*[Math]::Sin($b)
    $point = New-Object System.Drawing.PointF (955+150*$x),(315+150*($y*.65-$z*.76))
    if ($null -ne $previous) {$graphics.DrawLine($pen,$previous,$point)}
    $previous=$point
  }
}
$mono = New-Object System.Drawing.Font 'Consolas',13
$heading = New-Object System.Drawing.Font 'Segoe UI',62,([System.Drawing.FontStyle]::Regular)
$serif = New-Object System.Drawing.Font 'Georgia',63,([System.Drawing.FontStyle]::Italic)
$body = New-Object System.Drawing.Font 'Segoe UI',19
$graphics.DrawString('SIDDHARTHA GOSWAMI / SIDG.DEV',$mono,$orange,55,48)
$graphics.DrawString('Intelligence,',$heading,$white,48,155)
$graphics.DrawString('with intention.',$serif,$orange,48,252)
$graphics.DrawString('AI engineering. Scientific ML. Systems thinking.',$body,$muted,55,425)
$graphics.DrawString('MATHEMATICS & COMPUTING / IIT ROORKEE',$mono,$muted,55,555)
$bitmap.Save((Join-Path $PSScriptRoot '../public/social-preview.png'),[System.Drawing.Imaging.ImageFormat]::Png)
$graphics.Dispose(); $bitmap.Dispose(); $white.Dispose(); $orange.Dispose(); $muted.Dispose(); $pen.Dispose(); $mono.Dispose(); $heading.Dispose(); $serif.Dispose(); $body.Dispose()
