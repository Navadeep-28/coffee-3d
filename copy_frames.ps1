$sourceDir = "c:\Users\Ajay Kumar\Desktop\coffee\temp_frames"
$destDir = "c:\Users\Ajay Kumar\Desktop\coffee\app\public\frames"

for ($i = 0; $i -lt 80; $i++) {
    $sourceNum = "{0:D2}" -f $i
    $sourcePath = "$sourceDir\frame_${sourceNum}_delay-0.1s.gif"
    $destPath = "$destDir\frame_$i.gif"
    Copy-Item $sourcePath $destPath
}
Write-Host "Copied 80 frames"
