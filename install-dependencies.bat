@echo off
echo ========================================
echo    INSTALACION DE DEPENDENCIAS
echo    Sistema de Microservicios Matematicos
echo ========================================
echo.

echo [1/6] Instalando dependencias del microservicio de Suma...
cd suma
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Fallo al instalar dependencias de Suma
    pause
    exit /b 1
)
cd ..

echo [2/6] Instalando dependencias del microservicio de Resta...
cd resta
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Fallo al instalar dependencias de Resta
    pause
    exit /b 1
)
cd ..

echo [3/6] Instalando dependencias del microservicio de Multiplicacion...
cd multiplicacion
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Fallo al instalar dependencias de Multiplicacion
    pause
    exit /b 1
)
cd ..

echo [4/6] Instalando dependencias del microservicio de Division...
cd division
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Fallo al instalar dependencias de Division
    pause
    exit /b 1
)
cd ..

echo [5/6] Instalando dependencias del Frontend React...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Fallo al instalar dependencias del Frontend
    pause
    exit /b 1
)
cd ..

echo [6/6] Instalando dependencias del proyecto principal...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Fallo al instalar dependencias del proyecto principal
    pause
    exit /b 1
)

echo.
echo ========================================
echo    INSTALACION COMPLETADA EXITOSAMENTE
echo ========================================
echo.
echo Servicios disponibles:
echo - Suma: Puerto 3001
echo - Resta: Puerto 3002  
echo - Multiplicacion: Puerto 3003
echo - Division: Puerto 3004
echo - Frontend React: Puerto 3000
echo.
echo Para iniciar todos los servicios, ejecuta: start-all-services.bat
echo.
pause






