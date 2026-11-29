# Rebuild the code-drawn share card on Windows.
Add-Type -AssemblyName System.Drawing
$bitmap = New-Object System.Drawing.Bitmap 1200,630
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$graphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#15121e'))
$white = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#f5f0ff'))
$accent = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#d6ff75'))
$purple = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#b399ff'))
$muted = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#b7b0c8'))
$panel = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#211c30'))
$pen = New-Object System.Drawing.Pen ([System.Drawing.ColorTranslator]::FromHtml('#b399ff')),2
$mono = New-Object System.Drawing.Font 'Consolas',13
$heading = New-Object System.Drawing.Font 'Segoe UI',52,([System.Drawing.FontStyle]::Bold)
$serif = New-Object System.Drawing.Font 'Georgia',30,([System.Drawing.FontStyle]::Italic)
$body = New-Object System.Drawing.Font 'Segoe UI',18
$graphics.DrawString('SIDDHARTHA GOSWAMI / SIDG.DEV',$mono,$accent,55,48)
$graphics.DrawString('I make AI work.',$heading,$white,48,158)
$graphics.DrawString('And software that goes further.',$serif,$purple,55,265)
$graphics.DrawString('Agents / ML / Full-stack / Systems',$body,$muted,55,395)
$graphics.DrawString('IIT ROORKEE / ENGINEER & BUILDER',$mono,$muted,55,555)
$graphics.FillRectangle($purple,789,156,356,356)
$graphics.FillRectangle($panel,780,147,356,356)
$graphics.DrawRectangle($pen,780,147,356,356)
$graphics.DrawString('SELECTED BUILDS',$mono,$accent,805,170)
$labels=@('AgentGuard','EchoMind','Knowwise','NetSentinel')
for($i=0;$i -lt $labels.Length;$i++) {
 $rowTop=225+$i*60
 $graphics.DrawString('+',$mono,$accent,807,$rowTop)
 $graphics.DrawString($labels[$i],$body,$white,839,($rowTop-4))
}
$bitmap.Save((Join-Path $PSScriptRoot '../public/social-preview.png'),[System.Drawing.Imaging.ImageFormat]::Png)
$graphics.Dispose(); $bitmap.Dispose(); $white.Dispose(); $accent.Dispose(); $purple.Dispose(); $muted.Dispose(); $panel.Dispose(); $pen.Dispose(); $mono.Dispose(); $heading.Dispose(); $serif.Dispose(); $body.Dispose()
