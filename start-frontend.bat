@echo off
echo ========================================
echo    INICIANDO FRONTEND REACT
echo    Sistema de Microservicios Matematicos
echo ========================================
echo.

echo Verificando que los microservicios esten ejecutandose...
echo - Suma: http://localhost:3001
echo - Resta: http://localhost:3002
echo - Multiplicacion: http://localhost:3003
echo - Division: http://localhost:3004
echo.

echo [1/3] Navegando a la carpeta frontend...
cd frontend

echo [2/3] Verificando dependencias...
if not exist "node_modules" (
    echo Instalando dependencias...
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: Fallo al instalar dependencias
        pause
        exit /b 1
    )
) else (
    echo Dependencias ya instaladas
)

echo [3/3] Iniciando Frontend React...
echo.
echo El frontend se abrira en: http://localhost:3000
echo.
echo Presiona Ctrl+C para detener el servidor
echo.

call npm start






