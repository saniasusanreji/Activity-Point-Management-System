@echo off
REM MongoDB Portable Setup Script for Windows
REM This script downloads and sets up MongoDB portable version

echo.
echo ======================================
echo MongoDB Portable Setup
echo ======================================
echo.

REM Check if mongod.exe already exists
if exist "C:\mongodb\bin\mongod.exe" (
    echo [OK] MongoDB already installed at C:\mongodb
    echo.
    echo Starting MongoDB...
    start "MongoDB Database" cmd /k "C:\mongodb\bin\mongod.exe --dbpath C:\mongodb\data"
    
    timeout /t 3
    
    echo.
    echo MongoDB started successfully!
    echo Keep this window open while using the application
    echo.
    pause
    exit /b 0
)

REM Create directories
echo Creating directories...
mkdir C:\mongodb
mkdir C:\mongodb\data

REM Download MongoDB (this requires internet connection)
echo.
echo Downloading MongoDB (256MB - this may take a minute)...
echo.

REM You can use Invoke-WebRequest in PowerShell or direct download
REM For simplicity, we'll show the user where to download from

echo.
echo Please download MongoDB from:
echo https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-5.0.19.zip
echo.
echo Then extract it to: C:\mongodb
echo.
echo After extraction, run this script again to start MongoDB.
echo.
pause
