@echo off
title MTV - Modern Indonesian TV Streaming Server
color 0A
echo ========================================================
echo          MTV - WEB STREAMING TV INDONESIA
echo ========================================================
echo.
echo [1/2] Menjalankan MTV Backend Proxy API (Port 5000)...
start "MTV Backend API & Proxy (Port 5000)" cmd /k "cd /d %~dp0..\..\backend && npm start"

echo [2/2] Menjalankan MTV Frontend Vite Dev Server (Port 5173)...
start "MTV Frontend (Port 5173)" cmd /k "cd /d %~dp0..\..\frontend && npm run dev"

echo.
echo ========================================================
echo  Server telah aktif dan berjalan!
echo  Backend API & Proxy : http://localhost:5000
echo  Frontend Web App    : http://localhost:5173
echo.
echo  Tips Admin: Password login admin default adalah "admin"
echo ========================================================
timeout /t 3 >nul
start http://localhost:5173
