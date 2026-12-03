Write-Host "======================================================" -ForegroundColor Cyan
Write-Host "          Starting StayNest Application               " -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "1. Starting Backend Server on port 5000..." -ForegroundColor Green
Start-Process cmd -ArgumentList "/k cd server && npm run dev"

Start-Sleep -Seconds 3

Write-Host "2. Starting Frontend Dev Server..." -ForegroundColor Green
Start-Process cmd -ArgumentList "/k cd client && npm run dev"

Write-Host ""
Write-Host "StayNest services launched in separate windows!" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "Backend:  http://localhost:5000" -ForegroundColor Cyan
