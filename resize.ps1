Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile('D:\SCRATCH\scratch-desktop\SaoViet.png')
$bmp = new-object System.Drawing.Bitmap 960, 720
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.DrawImage($img, 0, 0, 960, 720)
$g.Dispose()
$bmp.Save('D:\SCRATCH\scratch-desktop\SaoViet_resized.png', [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
$img.Dispose()
$hash = (Get-FileHash 'D:\SCRATCH\scratch-desktop\SaoViet_resized.png' -Algorithm MD5).Hash.ToLower()
Write-Host "MD5: $hash"
Copy-Item 'D:\SCRATCH\scratch-desktop\SaoViet_resized.png' "D:\SCRATCH\scratch-desktop\static\fetched\$hash.png"
