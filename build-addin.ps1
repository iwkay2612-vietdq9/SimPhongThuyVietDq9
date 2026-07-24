# Build Sim Phong Thuy Excel Add-in (.xlam)
# Script tao file Excel Add-in voi module VBA

$ErrorActionPreference = "Stop"
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$basFile = Join-Path $scriptDir "SimPhongThuy.bas"
$outputXlam = Join-Path $scriptDir "SimPhongThuy.xlam"
$outputXlsm = Join-Path $scriptDir "SimPhongThuy.xlsm"

# Kiem tra file .bas ton tai
if (-not (Test-Path $basFile)) {
    Write-Error "Khong tim thay file: $basFile"
    exit 1
}

Write-Host "Dang tao Excel Add-in..." -ForegroundColor Cyan

# Khoi tao Excel COM
$excel = $null
$wb = $null
try {
    $excel = New-Object -ComObject Excel.Application
    $excel.Visible = $false
    $excel.DisplayAlerts = $false
    
    # Tao workbook moi
    $wb = $excel.Workbooks.Add()
    
    # Import module VBA
    Write-Host "Dang import module SimPhongThuy.bas..." -ForegroundColor Yellow
    $vbProject = $wb.VBProject
    $vbProject.VBComponents.Import($basFile) | Out-Null
    Write-Host "Da import module thanh cong!" -ForegroundColor Green
    
    # Luu thanh .xlam (Add-in)
    if (Test-Path $outputXlam) { Remove-Item $outputXlam -Force }
    # xlOpenXMLAddIn = 55
    $wb.SaveAs($outputXlam, 55)
    Write-Host "Da luu file Add-in: $outputXlam" -ForegroundColor Green
    
    # Dong workbook hien tai
    $wb.Close($false)
    $wb = $null
    
    # Tao them ban .xlsm de test
    $wb2 = $excel.Workbooks.Add()
    $wb2.VBProject.VBComponents.Import($basFile) | Out-Null
    
    # Them sheet mau voi du lieu test
    $ws = $wb2.Worksheets(1)
    $ws.Name = "SimPhongThuy"
    
    # Header
    $ws.Cells.Item(1, 1).Value2 = "So Dien Thoai"
    $ws.Cells.Item(1, 1).Font.Bold = $true
    $ws.Cells.Item(1, 1).Interior.Color = 32768  # Green
    $ws.Cells.Item(1, 1).Font.Color = 16777215   # White
    
    # Du lieu mau tu anh
    $phones = @(
        "0975249677", "0976558741", "0982534527", "0325266931",
        "0349586449", "0378154543", "0349927587", "0377525594", "0338882749"
    )
    for ($i = 0; $i -lt $phones.Length; $i++) {
        $ws.Cells.Item($i + 2, 1).NumberFormat = "@"
        $ws.Cells.Item($i + 2, 1).Value2 = $phones[$i]
    }
    
    $ws.Columns.Item(1).AutoFit() | Out-Null
    
    if (Test-Path $outputXlsm) { Remove-Item $outputXlsm -Force }
    # xlOpenXMLWorkbookMacroEnabled = 52
    $wb2.SaveAs($outputXlsm, 52)
    Write-Host "Da luu file test: $outputXlsm" -ForegroundColor Green
    
    $wb2.Close($false)
    $wb2 = $null
    
    Write-Host ""
    Write-Host "=== HOAN TAT ===" -ForegroundColor Green
    Write-Host "1. File Add-in:  $outputXlam" -ForegroundColor White
    Write-Host "2. File test:    $outputXlsm" -ForegroundColor White
    Write-Host ""
    Write-Host "HUONG DAN:" -ForegroundColor Cyan
    Write-Host "- Mo file SimPhongThuy.xlsm" -ForegroundColor White
    Write-Host "- Nhan Alt+F8 -> chon SimPhongThuy_PhanTich -> Run" -ForegroundColor White
    Write-Host "- Hoac dung ham: =SPT_MenhSim(A2), =SPT_TenQue(A2)..." -ForegroundColor White
    
} catch {
    Write-Error "Loi: $_"
    Write-Host ""
    Write-Host "NEU LOI 'Programmatic access to VBProject':" -ForegroundColor Yellow
    Write-Host "Mo Excel -> File -> Options -> Trust Center -> Trust Center Settings" -ForegroundColor White
    Write-Host "-> Macro Settings -> Tick 'Trust access to the VBA project object model'" -ForegroundColor White
} finally {
    if ($wb -ne $null) {
        try { $wb.Close($false) } catch {}
        [System.Runtime.InteropServices.Marshal]::ReleaseComObject($wb) | Out-Null
    }
    if ($excel -ne $null) {
        $excel.Quit()
        [System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) | Out-Null
    }
    [GC]::Collect()
    [GC]::WaitForPendingFinalizers()
}
