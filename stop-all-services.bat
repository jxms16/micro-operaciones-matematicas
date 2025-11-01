@echo off
echo ========================================
echo    DETENIENDO TODOS LOS SERVICIOS
echo    Sistema de Microservicios Matematicos
echo ========================================
echo.

echo Deteniendo procesos de Node.js...
taskkill /f /im node.exe 2>nul
if %errorlevel% equ 0 (
    echo Servicios detenidos exitosamente
) else (
    echo No se encontraron procesos de Node.js ejecutandose
)

echo.
echo ========================================
echo    SERVICIOS DETENIDOS
echo ========================================
echo.
echo Todos los microservicios han sido detenidos.
echo.
echo Para volver a iniciar los servicios, ejecuta: start-all-services.bat
echo.
pause






