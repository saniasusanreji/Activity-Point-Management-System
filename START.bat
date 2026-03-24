@echo off
REM KTU Activity Point Management System - Startup Script for Windows

echo.
echo ======================================
echo KTU Activity Point Management System
echo ======================================
echo.

REM Check if MongoDB is installed
echo Checking MongoDB installation...
where mongo >nul 2>nul
if %ERRORLEVEL% == 0 (
    echo [OK] MongoDB found
) else (
    echo [WARNING] MongoDB not found in PATH
    echo Please install MongoDB first or start it manually
    echo.
    echo Download: https://www.mongodb.com/try/download/community
    pause
)

echo.
echo Starting Backend...
echo.

REM Navigate to backend and start
cd /d "%~dp0backend"

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
)

REM Start backend in a new window
start "KTU Backend - Port 5000" cmd /k "npm run dev"

echo.
timeout /t 3

echo.
echo Starting Frontend...
echo.

REM Navigate to frontend and start
cd /d "%~dp0frontend"

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
)

REM Start frontend in a new window
start "KTU Frontend - Port 3000" cmd /k "npm start"

echo.
echo ======================================
echo Services Starting...
echo ======================================
echo.
echo Backend: http://127.0.0.1:5000
echo Frontend: http://127.0.0.1:3000
echo.
echo Please wait 30 seconds for servers to fully start...
echo.
echo Demo Credentials:
echo   Student: arjun@college.edu / password123
echo   Advisor: advisor@ktu.edu.in / password123
echo.
echo ======================================
echo.

pause
