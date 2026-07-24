# Cài đặt Sim Phong Thủy Add-in vào Excel
# Script này được gọi bởi CaiDat.bat
$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$sourceXlam = Join-Path $scriptDir "SimPhongThuy.xlam"
$addinsFolder = [System.IO.Path]::Combine($env:APPDATA, "Microsoft", "AddIns")
$destXlam = Join-Path $addinsFolder "SimPhongThuy.xlam"

# === Kiểm tra file nguồn ===
if (-not (Test-Path $sourceXlam)) {
    Write-Host "  [LOI] Khong tim thay file: $sourceXlam" -ForegroundColor Red
    exit 1
}

# === Đóng Excel nếu đang mở ===
$excelProcess = Get-Process -Name "EXCEL" -ErrorAction SilentlyContinue
if ($excelProcess) {
    Write-Host "  [!] Excel dang mo. Dang dong Excel..." -ForegroundColor Yellow
    Write-Host "      (Hay luu cong viec truoc khi tiep tuc)" -ForegroundColor Yellow
    
    # Thử đóng nhẹ nhàng
    $excelProcess | ForEach-Object { $_.CloseMainWindow() | Out-Null }
    Start-Sleep -Seconds 3
    
    # Kiểm tra lại
    $excelProcess = Get-Process -Name "EXCEL" -ErrorAction SilentlyContinue
    if ($excelProcess) {
        Write-Host "  [!] Khong the dong Excel tu dong." -ForegroundColor Red
        Write-Host "      Hay dong Excel thu cong roi chay lai." -ForegroundColor Red
        exit 1
    }
    Write-Host "  -> Da dong Excel." -ForegroundColor Green
}

# === Tạo thư mục AddIns nếu chưa có ===
if (-not (Test-Path $addinsFolder)) {
    New-Item -Path $addinsFolder -ItemType Directory -Force | Out-Null
    Write-Host "  -> Da tao thu muc AddIns" -ForegroundColor Green
}

# === Copy file .xlam ===
Write-Host "  [1/2] Dang copy add-in vao thu muc Excel..." -ForegroundColor Cyan
try {
    Copy-Item $sourceXlam $destXlam -Force
    Write-Host "  -> Da copy vao: $destXlam" -ForegroundColor Green
} catch {
    Write-Host "  [LOI] Khong the copy file. Co the Excel dang mo." -ForegroundColor Red
    Write-Host "  Hay dong tat ca cua so Excel roi chay lai." -ForegroundColor Yellow
    exit 1
}

# === Đăng ký add-in trong Excel ===
Write-Host "  [2/2] Dang dang ky add-in trong Excel..." -ForegroundColor Cyan
$excel = $null
try {
    $excel = New-Object -ComObject Excel.Application
    $excel.Visible = $false
    $excel.DisplayAlerts = $false

    # Tìm add-in đã có
    $found = $false
    foreach ($addin in $excel.AddIns) {
        if ($addin.Name -eq "SimPhongThuy.xlam") {
            $addin.Installed = $false
            Start-Sleep -Milliseconds 500
            $addin.Installed = $true
            $found = $true
            break
        }
    }

    # Nếu chưa có, thêm mới
    if (-not $found) {
        $newAddin = $excel.AddIns.Add($destXlam)
        $newAddin.Installed = $true
    }

    Start-Sleep -Seconds 1
    Write-Host "  -> Da kich hoat add-in thanh cong!" -ForegroundColor Green

} catch {
    Write-Host "  [!] Khong the dang ky tu dong: $($_.Exception.Message)" -ForegroundColor Yellow
    Write-Host "  Ban co the kich hoat thu cong:" -ForegroundColor White
    Write-Host "    1. Mo Excel" -ForegroundColor White
    Write-Host "    2. File > Options > Add-ins" -ForegroundColor White
    Write-Host "    3. Manage: Excel Add-ins > Go..." -ForegroundColor White
    Write-Host "    4. Browse... > Chon file SimPhongThuy.xlam" -ForegroundColor White
} finally {
    if ($excel -ne $null) {
        try { $excel.Quit() } catch {}
        try { [System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) | Out-Null } catch {}
    }
    [GC]::Collect()
    [GC]::WaitForPendingFinalizers()
}

# === Thông báo hoàn tất ===
Write-Host ""
Write-Host "  ============================================" -ForegroundColor Green
Write-Host "    CAI DAT HOAN TAT!" -ForegroundColor Green
Write-Host "  ============================================" -ForegroundColor Green
Write-Host ""
Write-Host "  HUONG DAN SU DUNG:" -ForegroundColor Cyan
Write-Host "  1. Mo Excel bat ky" -ForegroundColor White
Write-Host "  2. Tab 'Phong Thuy' se xuat hien tren Ribbon" -ForegroundColor White
Write-Host "  3. Nhan nut 'Phan tich Phong Thuy'" -ForegroundColor White
Write-Host "  4. Chon cot chua so dien thoai" -ForegroundColor White
Write-Host ""
Write-Host "  CAC HAM CO THE DUNG:" -ForegroundColor Cyan
Write-Host "    =SPT_MenhSim(A1)   -> Menh: Kim/Moc/Thuy/Hoa/Tho" -ForegroundColor Yellow
Write-Host "    =SPT_TenQue(A1)    -> Ten que Kinh Dich" -ForegroundColor Yellow
Write-Host "    =SPT_CatHung(A1)   -> Dai Cat/Cat/Binh Hoa/Hung" -ForegroundColor Yellow
Write-Host "    =SPT_NangLuong(A1) -> OK/Yeu" -ForegroundColor Yellow
Write-Host "    =SPT_ChuanHoa(A1)  -> Chuan hoa so dien thoai" -ForegroundColor Yellow
Write-Host ""
