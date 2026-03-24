param(
    [switch]$SkipMongoDB = $false
)

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "KTU Activity Point Management System" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check MongoDB
if (-not $SkipMongoDB) {
    Write-Host "Checking MongoDB..." -ForegroundColor Yellow
    $mongoCheck = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
    
    if ($mongoCheck) {
        if ($mongoCheck.Status -eq "Running") {
            Write-Host "[OK] MongoDB is running" -ForegroundColor Green
        } else {
            Write-Host "[INFO] Starting MongoDB service..." -ForegroundColor Yellow
            Start-Service -Name "MongoDB" -ErrorAction SilentlyContinue
            Start-Sleep -Seconds 2
        }
    } else {
        Write-Host "[WARNING] MongoDB service not found" -ForegroundColor Yellow
        Write-Host "Make sure MongoDB is running before continuing" -ForegroundColor Yellow
        Write-Host ""
    }
}

# Backend
Write-Host ""
Write-Host "Starting Backend..." -ForegroundColor Cyan
$backendPath = Join-Path $PSScriptRoot "backend"
$frontendPath = Join-Path $PSScriptRoot "frontend"

if (-not (Test-Path "$backendPath\node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    Push-Location $backendPath
    npm install
    Pop-Location
}

Start-Process -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd '$backendPath'; npm run dev" -WindowTitle "KTU Backend (5000)"

Start-Sleep -Seconds 3

# Frontend
Write-Host ""
Write-Host "Starting Frontend..." -ForegroundColor Cyan

if (-not (Test-Path "$frontendPath\node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    Push-Location $frontendPath
    npm install
    Pop-Location
}

Start-Process -FilePath "powershell" -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; npm start" -WindowTitle "KTU Frontend (3000)"

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Services Starting..." -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Backend:  http://127.0.0.1:5000" -ForegroundColor Cyan
Write-Host "Frontend: http://127.0.0.1:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Please wait 30 seconds for servers to fully start..." -ForegroundColor Yellow
Write-Host ""
Write-Host "Demo Credentials:" -ForegroundColor Yellow
Write-Host "  Student: arjun@college.edu / password123" -ForegroundColor Gray
Write-Host "  Advisor: advisor@ktu.edu.in / password123" -ForegroundColor Gray
Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
