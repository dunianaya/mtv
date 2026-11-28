@echo off
title MTV - Auto Update & Scan Server Streaming
color 0E
echo ========================================================
echo       MTV - AUTO SCAN & UPDATE SERVER STREAMING
echo ========================================================
echo.
echo Memulai scanning server streaming baru untuk seluruh channel TV...
cd /d "%~dp0..\..\backend"
node -e "require('./src/services/serverScanner').autoUpdateAllChannelServers().then(r => { console.log('Selesai!'); process.exit(0); }).catch(e => { console.error(e); process.exit(1); })"
echo.
echo ========================================================
echo Proses scan server selesai. Database channel telah diperbarui!
echo ========================================================
pause
