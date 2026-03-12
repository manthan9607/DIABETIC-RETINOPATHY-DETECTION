@echo off
echo ============================================
echo  Diabetic Retinopathy Detection System
echo  Environment Setup Script
echo ============================================
echo.

REM Check if Python 3.12 is installed
echo [1/5] Checking Python 3.12 installation...
py -3.12 --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python 3.12 is not installed!
    echo.
    echo Please download and install Python 3.12 from:
    echo https://www.python.org/downloads/
    echo.
    pause
    exit /b 1
)
echo [✓] Python 3.12 found
echo.

REM Check if venv already exists
if exist "venv\" (
    echo [WARNING] Virtual environment already exists!
    echo.
    set /p recreate="Do you want to recreate it? (y/n): "
    if /i "%recreate%"=="y" (
        echo Deleting existing virtual environment...
        rmdir /s /q venv
    ) else (
        echo Keeping existing virtual environment.
        goto install_packages
    )
    echo.
)

REM Create virtual environment
echo [2/5] Creating virtual environment...
py -3.12 -m venv venv
if errorlevel 1 (
    echo [ERROR] Failed to create virtual environment!
    pause
    exit /b 1
)
echo [✓] Virtual environment created
echo.

:install_packages
REM Upgrade pip
echo [3/5] Upgrading pip...
venv\Scripts\python.exe -m pip install --upgrade pip --quiet
echo [✓] Pip upgraded
echo.

REM Install packages
echo [4/5] Installing required packages...
echo This may take a few minutes...
echo.

if exist "requirements.txt" (
    echo Installing from requirements.txt...
    venv\Scripts\python.exe -m pip install -r requirements.txt --quiet
) else (
    echo Installing packages individually...
    venv\Scripts\python.exe -m pip install flask flask-cors pillow inference-sdk --quiet
)

if errorlevel 1 (
    echo [ERROR] Failed to install packages!
    pause
    exit /b 1
)
echo [✓] All packages installed
echo.

REM Verify installation
echo [5/5] Verifying installation...
venv\Scripts\python.exe -c "import flask, flask_cors, PIL, inference_sdk; print('[✓] All packages verified successfully!')"
if errorlevel 1 (
    echo [ERROR] Package verification failed!
    pause
    exit /b 1
)
echo.

REM Create uploads directory if it doesn't exist
if not exist "uploads\" (
    mkdir uploads
    echo [✓] Created uploads directory
)

echo ============================================
echo  Setup Complete!
echo ============================================
echo.
echo Your environment is ready to use.
echo.
echo To start the server:
echo   1. Run: venv\Scripts\activate
echo   2. Run: python server.py
echo.
echo Or simply double-click: start_server.bat
echo.
echo To verify your setup:
echo   venv\Scripts\python.exe --version
echo   venv\Scripts\python.exe -m pip list
echo.
pause
