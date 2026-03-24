# MongoDB Setup Script for Windows PowerShell
# This script sets up portable MongoDB and starts it

Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "MongoDB Portable Setup & Start" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB already exists
if (Test-Path "C:\mongodb\bin\mongod.exe") {
    Write-Host "[OK] MongoDB found at C:\mongodb" -ForegroundColor Green
    Write-Host ""
    Write-Host "Starting MongoDB..." -ForegroundColor Yellow
    
    # Create data directory if it doesn't exist
    if (-not (Test-Path "C:\mongodb\data")) {
        New-Item -ItemType Directory -Path "C:\mongodb\data" -Force | Out-Null
    }
    
    # Start MongoDB
    & "C:\mongodb\bin\mongod.exe" --dbpath "C:\mongodb\data"
    
    exit 0
}

# MongoDB not found
Write-Host "[ERROR] MongoDB not found at C:\mongodb" -ForegroundColor Red
Write-Host ""
Write-Host "Options:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Download and extract MongoDB manually:" -ForegroundColor Cyan
Write-Host "   - Download: https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-5.0.19.zip" -ForegroundColor Gray
Write-Host "   - Extract to: C:\mongodb" -ForegroundColor Gray
Write-Host "   - Run this script again" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Install MongoDB Community Edition (with Windows Service):" -ForegroundColor Cyan
Write-Host "   - Download: https://www.mongodb.com/try/download/community" -ForegroundColor Gray
Write-Host "   - Run the MSI installer" -ForegroundColor Gray
Write-Host "   - Check 'Install MongoDB as Windows Service'" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Use the INSTALL_MONGODB.md guide:" -ForegroundColor Cyan
Write-Host "   - Read the file for detailed instructions" -ForegroundColor Gray
Write-Host ""

Read-Host "Press Enter when you're done"
