#!/usr/bin/env powershell

# AI-Powered Indian Financial Advisor Chatbot Runner
Write-Host "====================================================" -ForegroundColor Cyan
Write-Host "🏦  AI-Powered Indian Financial Advisor Chatbot  💰" -ForegroundColor Yellow
Write-Host "====================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "✨ Features:" -ForegroundColor Green
Write-Host "  🎯 Smart Investment Tracker with AI Analytics" -ForegroundColor White
Write-Host "  ⛓️ Blockchain-based SIP Goal Tracker" -ForegroundColor White
Write-Host "  🤖 AI Financial Assistant with NLP" -ForegroundColor White
Write-Host "  💚 Financial Health Score System" -ForegroundColor White
Write-Host "  📊 Interactive Portfolio Visualizer" -ForegroundColor White
Write-Host ""

# Check if Python is installed
try {
    $pythonVersion = python --version 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Python found: $pythonVersion" -ForegroundColor Green
    } else {
        Write-Host "❌ Python not found! Please install Python 3.8 or higher." -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
} catch {
    Write-Host "❌ Python not found! Please install Python 3.8 or higher." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "🚀 Starting the enhanced financial advisor..." -ForegroundColor Cyan
Write-Host "📱 The web interface will open automatically at http://localhost:5000" -ForegroundColor Yellow
Write-Host ""

# Run the main application
try {
    python main.py
} catch {
    Write-Host "❌ Error starting the application: $_" -ForegroundColor Red
}

Write-Host ""
Write-Host "👋 Thank you for using the AI Financial Advisor!" -ForegroundColor Green
Read-Host "Press Enter to exit"