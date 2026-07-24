@echo off
title Cai Dat Sim Phong Thuy - Excel Add-in
color 0A

echo.
echo  ================================================
echo       CAI DAT SIM PHONG THUY ADD-IN
echo       Phan tich phong thuy so dien thoai
echo  ================================================
echo.

:: Kiem tra file .xlam
set "SCRIPT_DIR=%~dp0"
set "XLAM_FILE=%SCRIPT_DIR%SimPhongThuy.xlam"

if not exist "%XLAM_FILE%" (
    echo  [LOI] Khong tim thay file SimPhongThuy.xlam!
    echo  Hay dam bao file SimPhongThuy.xlam nam cung thu muc voi file nay.
    echo.
    pause
    exit /b 1
)

echo  Dang cai dat add-in...
echo.

:: Goi PowerShell script de cai dat
powershell -ExecutionPolicy Bypass -NoProfile -File "%SCRIPT_DIR%install.ps1"

if %errorlevel% neq 0 (
    echo.
    echo  [!] Co loi khi cai dat tu dong.
    echo  Ban co the cai dat thu cong theo huong dan trong file README.txt
    echo.
)

echo.
echo  Nhan phim bat ky de dong...
pause >nul
