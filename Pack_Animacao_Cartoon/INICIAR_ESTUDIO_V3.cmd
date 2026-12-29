@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "$studioRoot=(Get-Location).Path; if(-not (Get-NetTCPConnection -LocalPort 5178 -State Listen -ErrorAction SilentlyContinue)){Start-Process -FilePath 'node' -ArgumentList 'server.mjs' -WorkingDirectory $studioRoot -WindowStyle Hidden}; for($studioAttempt=0;$studioAttempt -lt 40;$studioAttempt++){try{$studioResponse=Invoke-WebRequest -Uri 'http://localhost:5178/v3.html' -UseBasicParsing -TimeoutSec 1; if($studioResponse.StatusCode -eq 200){break}}catch{}; Start-Sleep -Milliseconds 150}; Start-Process 'http://localhost:5178/v3.html'"
