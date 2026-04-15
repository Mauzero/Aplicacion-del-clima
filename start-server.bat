@echo off
REM Iniciar servidor de Weather App en Windows
REM Ejecuta este archivo haciendo doble click

echo.
echo ====================================
echo Weather App Development Server
echo ====================================
echo.

REM Verificar si Node está instalado
where node >nul 2>nul
if %errorlevel% equ 0 (
    echo ✓ Node.js detectado
    echo.
    echo Iniciando servidor...
    echo.
    node server.js
) else (
    echo ✗ Node.js no está instalado
    echo.
    echo Alternativas:
    echo 1. Instala Node.js desde https://nodejs.org/
    echo 2. O usa Python:
    echo    python -m http.server 8000
    echo 3. O usa Live Server en VS Code
    echo.
    pause
)
