# Script PowerShell para iniciar Weather App Server
# Uso: .\start-server.ps1
# 
# Si obtienes error de permisos:
# Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

Write-Host ""
Write-Host "===================================="
Write-Host "Weather App Development Server"
Write-Host "===================================="
Write-Host ""

# Verificar si Node.js está instalado
$nodeExists = $null -ne (Get-Command node -ErrorAction SilentlyContinue)

if ($nodeExists) {
    Write-Host "✓ Node.js detectado"
    Write-Host ""
    Write-Host "Iniciando servidor..."
    Write-Host ""
    
    # Cambiar al directorio del script
    Set-Location $PSScriptRoot
    
    # Ejecutar servidor
    & node server.js
} else {
    Write-Host "✗ Node.js no está instalado"
    Write-Host ""
    Write-Host "Alternativas:"
    Write-Host "1. Instala Node.js desde https://nodejs.org/"
    Write-Host "2. O usa Python:"
    Write-Host "   python -m http.server 8000"
    Write-Host "3. O usa Live Server en VS Code"
    Write-Host ""
    
    # Preguntar qué hacer
    $python = $null -ne (Get-Command python -ErrorAction SilentlyContinue)
    
    if ($python) {
        Write-Host "✓ Python detectado"
        $response = Read-Host "¿Usar Python para servir? (s/n)"
        
        if ($response -eq "s" -or $response -eq "S") {
            Write-Host ""
            Write-Host "Iniciando servidor Python..."
            Write-Host ""
            Write-Host "Abre navegador en: http://localhost:8000"
            Write-Host ""
            
            Set-Location $PSScriptRoot
            & python -m http.server 8000
        }
    }
    
    pause
}
