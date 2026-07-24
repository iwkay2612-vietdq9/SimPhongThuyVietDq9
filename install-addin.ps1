# Cai dat Sim Phong Thuy Add-in vao Excel
$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$sourceXlam = Join-Path $scriptDir "SimPhongThuy.xlam"
$addinsFolder = [System.IO.Path]::Combine($env:APPDATA, "Microsoft", "AddIns")
$destXlam = Join-Path $addinsFolder "SimPhongThuy.xlam"

if (-not (Test-Path $sourceXlam)) {
    Write-Error "Khong tim thay file: $sourceXlam"
    exit 1
}

# Tao thu muc AddIns neu chua co
if (-not (Test-Path $addinsFolder)) {
    New-Item -Path $addinsFolder -ItemType Directory -Force | Out-Null
}

# Copy file .xlam vao thu muc AddIns
Write-Host "Dang copy add-in vao thu muc Excel AddIns..." -ForegroundColor Cyan
Copy-Item $sourceXlam $destXlam -Force
Write-Host "Da copy: $destXlam" -ForegroundColor Green

# Dang ky add-in trong Excel qua COM
Write-Host "Dang dang ky add-in trong Excel..." -ForegroundColor Cyan
$excel = $null
try {
    $excel = New-Object -ComObject Excel.Application
    $excel.Visible = $false
    $excel.DisplayAlerts = $false

    # Kiem tra add-in da co chua
    $found = $false
    foreach ($addin in $excel.AddIns) {
        if ($addin.Name -eq "SimPhongThuy.xlam") {
            $addin.Installed = $true
            $found = $true
            Write-Host "Da kich hoat add-in co san!" -ForegroundColor Green
            break
        }
    }

    if (-not $found) {
        # Them add-in moi
        $newAddin = $excel.AddIns.Add($destXlam)
        $newAddin.Installed = $true
        Write-Host "Da them va kich hoat add-in moi!" -ForegroundColor Green
    }

    # Doi 1 giay de Excel luu setting
    Start-Sleep -Seconds 1

    Write-Host ""
    Write-Host "=== CAI DAT THANH CONG ===" -ForegroundColor Green
    Write-Host ""
    Write-Host "Add-in 'Sim Phong Thuy' da duoc cai vao Excel." -ForegroundColor White
    Write-Host "Tu gio mo bat ky file Excel nao cung co the dung:" -ForegroundColor White
    Write-Host "  =SPT_MenhSim(A1)   -> Kim/Moc/Thuy/Hoa/Tho" -ForegroundColor Yellow
    Write-Host "  =SPT_TenQue(A1)    -> Ten que Kinh Dich" -ForegroundColor Yellow
    Write-Host "  =SPT_CatHung(A1)   -> Dai Cat/Cat/Binh Hoa/Hung" -ForegroundColor Yellow
    Write-Host "  =SPT_NangLuong(A1) -> OK/Yeu" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "  Alt+F8 -> SimPhongThuy_PhanTich (chay macro phan tich ca cot)" -ForegroundColor Yellow

} catch {
    Write-Error "Loi: $_"
} finally {
    if ($excel -ne $null) {
        $excel.Quit()
        [System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) | Out-Null
    }
    [GC]::Collect()
    [GC]::WaitForPendingFinalizers()
}
