# Build & Install Sim Phong Thuy Add-in voi Ribbon button
# Tao file .xlam voi customUI.xml (nut Phong Thuy tren tab VietDQ)
$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$basFile = Join-Path $scriptDir "SimPhongThuy.bas"
$outputXlam = Join-Path $scriptDir "SimPhongThuy.xlam"
$addinsFolder = [System.IO.Path]::Combine($env:APPDATA, "Microsoft", "AddIns")
$destXlam = Join-Path $addinsFolder "SimPhongThuy.xlam"

if (-not (Test-Path $basFile)) { Write-Error "Khong tim thay: $basFile"; exit 1 }

Write-Host "=== BUILD & INSTALL SIM PHONG THUY ADD-IN ===" -ForegroundColor Cyan
Write-Host ""

# --- BUOC 1: Tao file .xlam ---
Write-Host "[1/4] Dang tao file .xlam..." -ForegroundColor Yellow
$excel = $null
try {
    $excel = New-Object -ComObject Excel.Application
    $excel.Visible = $false
    $excel.DisplayAlerts = $false

    $wb = $excel.Workbooks.Add()
    $wb.VBProject.VBComponents.Import($basFile) | Out-Null
    Write-Host "  -> Da import module VBA" -ForegroundColor Green

    if (Test-Path $outputXlam) { Remove-Item $outputXlam -Force }
    $wb.SaveAs($outputXlam, 55) # xlOpenXMLAddIn
    $wb.Close($false)
    Write-Host "  -> Da luu: $outputXlam" -ForegroundColor Green

    $excel.Quit()
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) | Out-Null
    $excel = $null
    [GC]::Collect()
    [GC]::WaitForPendingFinalizers()
    Start-Sleep -Seconds 1

} catch {
    Write-Error "Loi tao xlam: $_"
    if ($excel) { $excel.Quit(); [System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) | Out-Null }
    exit 1
}

# --- BUOC 2: Inject customUI.xml vao file .xlam (zip format) ---
Write-Host "[2/4] Dang them Ribbon button (customUI.xml)..." -ForegroundColor Yellow

$customUIXml = @'
<customUI xmlns="http://schemas.microsoft.com/office/2006/01/customui">
  <ribbon>
    <tabs>
      <tab id="tabSimPhongThuy" label="Phong Th&#7911;y">
        <group id="groupSPT" label="Sim Phong Th&#7911;y">
          <button id="buttonSPTPhanTich"
                  label="Ph&#226;n t&#237;ch&#xa;Phong Th&#7911;y"
                  size="large"
                  imageMso="ReviewTrackChanges"
                  onAction="SPT_Ribbon_PhanTich" />
        </group>
      </tab>
    </tabs>
  </ribbon>
</customUI>
'@

# .xlam la file zip, them customUI/customUI.xml va cap nhat [Content_Types].xml va .rels
Add-Type -AssemblyName System.IO.Compression.FileSystem
Add-Type -AssemblyName System.IO.Compression

$zipPath = $outputXlam

# Mo file zip
$zipStream = [System.IO.File]::Open($zipPath, [System.IO.FileMode]::Open, [System.IO.FileAccess]::ReadWrite)
$archive = [System.IO.Compression.ZipArchive]::new($zipStream, [System.IO.Compression.ZipArchiveMode]::Update)

# Them customUI/customUI.xml
$cuiEntry = $archive.CreateEntry("customUI/customUI.xml", [System.IO.Compression.CompressionLevel]::Optimal)
$cuiWriter = [System.IO.StreamWriter]::new($cuiEntry.Open())
$cuiWriter.Write($customUIXml)
$cuiWriter.Close()
Write-Host "  -> Da them customUI/customUI.xml" -ForegroundColor Green

# Cap nhat [Content_Types].xml - them Override cho customUI
$ctEntry = $archive.GetEntry("[Content_Types].xml")
$ctReader = [System.IO.StreamReader]::new($ctEntry.Open())
$ctContent = $ctReader.ReadToEnd()
$ctReader.Close()

if ($ctContent -notmatch "customUI") {
    $overrideTag = '  <Override PartName="/customUI/customUI.xml" ContentType="application/xml" />'
    $ctContent = $ctContent.Replace('</Types>', "$overrideTag`r`n</Types>")
    $ctEntry.Delete()
    $ctEntryNew = $archive.CreateEntry("[Content_Types].xml", [System.IO.Compression.CompressionLevel]::Optimal)
    $ctWriter = [System.IO.StreamWriter]::new($ctEntryNew.Open())
    $ctWriter.Write($ctContent)
    $ctWriter.Close()
    Write-Host "  -> Da cap nhat [Content_Types].xml" -ForegroundColor Green
}

# Cap nhat _rels/.rels - them relationship den customUI
$relsEntry = $archive.GetEntry("_rels/.rels")
$relsReader = [System.IO.StreamReader]::new($relsEntry.Open())
$relsContent = $relsReader.ReadToEnd()
$relsReader.Close()

if ($relsContent -notmatch "customUI") {
    $relTag = '  <Relationship Id="rIdCustomUI" Type="http://schemas.microsoft.com/office/2006/relationships/ui/extensibility" Target="customUI/customUI.xml" />'
    $relsContent = $relsContent.Replace('</Relationships>', "$relTag`r`n</Relationships>")
    $relsEntry.Delete()
    $relsEntryNew = $archive.CreateEntry("_rels/.rels", [System.IO.Compression.CompressionLevel]::Optimal)
    $relsWriter = [System.IO.StreamWriter]::new($relsEntryNew.Open())
    $relsWriter.Write($relsContent)
    $relsWriter.Close()
    Write-Host "  -> Da cap nhat _rels/.rels" -ForegroundColor Green
}

$archive.Dispose()
$zipStream.Close()

# --- BUOC 3: Copy vao thu muc AddIns ---
Write-Host "[3/4] Dang cai dat vao Excel..." -ForegroundColor Yellow
if (-not (Test-Path $addinsFolder)) { New-Item -Path $addinsFolder -ItemType Directory -Force | Out-Null }
Copy-Item $outputXlam $destXlam -Force
Write-Host "  -> Da copy vao: $destXlam" -ForegroundColor Green

# --- BUOC 4: Dang ky add-in trong Excel ---
Write-Host "[4/4] Dang kich hoat add-in..." -ForegroundColor Yellow
try {
    $excel2 = New-Object -ComObject Excel.Application
    $excel2.Visible = $false
    $excel2.DisplayAlerts = $false

    $found = $false
    foreach ($addin in $excel2.AddIns) {
        if ($addin.Name -eq "SimPhongThuy.xlam") {
            $addin.Installed = $false
            $addin.Installed = $true
            $found = $true
            break
        }
    }
    if (-not $found) {
        $newAddin = $excel2.AddIns.Add($destXlam)
        $newAddin.Installed = $true
    }

    Start-Sleep -Seconds 1
    $excel2.Quit()
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel2) | Out-Null
    [GC]::Collect()
    [GC]::WaitForPendingFinalizers()

    Write-Host "  -> Da kich hoat add-in!" -ForegroundColor Green
} catch {
    Write-Host "  -> Canh bao: $($_.Exception.Message)" -ForegroundColor Yellow
    Write-Host "  -> Ban co the kich hoat thu cong: File > Options > Add-ins > Manage Excel Add-ins > Go > Browse" -ForegroundColor White
}

Write-Host ""
Write-Host "============================================" -ForegroundColor Green
Write-Host "  CAI DAT THANH CONG!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green
Write-Host ""
Write-Host "Mo Excel -> Tab 'Phong Thuy' -> Nut 'Phan tich Phong Thuy'" -ForegroundColor White
Write-Host "Chon cot so dien thoai -> Ket qua se duoc tao trong sheet moi" -ForegroundColor White
Write-Host ""
