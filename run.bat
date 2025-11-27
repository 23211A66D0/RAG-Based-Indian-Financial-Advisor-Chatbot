@echo off
echo ====================================================
echo 🏦  AI-Powered Indian Financial Advisor Chatbot  💰
echo ====================================================
echo.
echo ✨ Features:
echo   🎯 Smart Investment Tracker with AI Analytics
echo   ⛓️ Blockchain-based SIP Goal Tracker  
echo   🤖 AI Financial Assistant with NLP
echo   💚 Financial Health Score System
echo   📊 Interactive Portfolio Visualizer
echo.
echo 🚀 Starting the enhanced financial advisor...
echo.

REM Check if Python is available
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python not found! Please install Python 3.8 or higher.
    pause
    exit /b 1
)

REM Run the main application
python main.py

echo.
echo 👋 Thank you for using the AI Financial Advisor!
pause