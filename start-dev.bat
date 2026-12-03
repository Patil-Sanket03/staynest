@echo off
echo ======================================================
echo           Starting StayNest Application
echo ======================================================
echo.
echo Starting Backend Server on port 5000...
start "StayNest Backend (Port 5000)" cmd /k "cd server && npm run dev"

timeout /t 3 >nul

echo Starting Frontend Dev Server...
start "StayNest Frontend (Port 5173)" cmd /k "cd client && npm run dev"

echo.
echo Both Frontend and Backend are starting up!
echo Frontend will be accessible at: http://localhost:5173
echo Backend API running at:         http://localhost:5000
echo.
pause
