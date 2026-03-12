@echo off
echo ============================================
echo  Diabetic Retinopathy Detection System
echo  Starting Server with Python 3.12...
echo ============================================
echo.

REM Check if virtual environment exists
if not exist "venv\Scripts\python.exe" (
    echo [ERROR] Virtual environment not found!
    echo.
    echo Please create the virtual environment first:
    echo   py -3.12 -m venv venv
    echo   venv\Scripts\activate
    echo   pip install flask flask-cors pillow inference-sdk
    echo.
    pause
    exit /b 1
)

echo [✓] Virtual environment found
echo [✓] Using Python 3.12 from venv
echo.
echo Server will start at http://127.0.0.1:5000
echo.
echo After server starts:
echo 1. Open home.html in your web browser
echo 2. Navigate through the application
echo.
echo Press Ctrl+C to stop the server
echo.
echo ============================================
echo.

REM Start server using venv Python
venv\Scripts\python.exe server.py

echo.
echo Server stopped.
pause
