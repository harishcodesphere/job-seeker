$ErrorActionPreference = "Stop"

Write-Host ">>> Starting Infinite Finance System... <<<" -ForegroundColor Cyan

# 1. Start Backend in Background
Write-Host "Starting Backend (FastAPI)..." -ForegroundColor Green
Start-Process -FilePath "uvicorn" -ArgumentList "main:app --reload" -WorkingDirectory ".\backend" -WindowStyle Minimized

# 2. Start Frontend
Write-Host "Starting Frontend (Vite)..." -ForegroundColor Green
Set-Location ".\frontend"
Write-Host "Installing frontend dependencies if needed..."
if (-not (Test-Path "node_modules")) {
    npm install
}
Write-Host "Running dev server..."
npm run dev
