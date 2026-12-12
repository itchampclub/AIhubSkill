@echo off
setlocal
chcp 65001 >nul
set "PYTHONUTF8=1"
where py >nul 2>&1
if errorlevel 1 (
    where python >nul 2>&1
    if errorlevel 1 (
        echo Python 3.9+ is required. Download it from https://www.python.org/downloads/.
        if "%~1"=="" pause
        exit /b 1
    )
    python "%~dp0install.py" %*
) else (
    py -3 "%~dp0install.py" %*
)
set "INSTALL_RESULT=%ERRORLEVEL%"
if "%~1"=="" pause
exit /b %INSTALL_RESULT%
