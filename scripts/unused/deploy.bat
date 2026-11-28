@echo off
title MTV - Deploy cPanel dan Production Build
color 0B
echo ======================================================
echo       MTV - AUTO DEPLOY CPANEL DAN HOSTING
echo ======================================================
echo.

cd /D "%~dp0..\..\backend"

echo [1/3] Memeriksa sintaks kode backend...
node -c src/app.js
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Ditemukan kesalahan sintaks kode backend. Deploy dibatalkan.
    pause
    exit /b %ERRORLEVEL%
)
echo [OK] Sintaks kode backend aman.
echo.

echo [2/3] Memulai Build Frontend React dan Upload FTP ke cPanel...
node scripts/deploy.js --build

echo.
echo ======================================================
echo    PROSES DEPLOY SELESAI!
echo    Website MTV Streaming telah sinkron di hosting cPanel.
echo ======================================================
pause
