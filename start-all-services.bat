@echo off
echo ========================================
echo    INICIANDO TODOS LOS MICROSERVICIOS
echo    Sistema de Operaciones Matematicas
echo ========================================
echo.

echo Verificando que XAMPP este ejecutandose...
echo - MySQL debe estar en puerto 3306
echo - MongoDB debe estar en puerto 27017
echo.

echo [1/5] Iniciando microservicio de Suma (Puerto 3001)...
start "Suma Microservice" cmd /k "cd suma && npm start"

echo [2/5] Iniciando microservicio de Resta (Puerto 3002)...
start "Resta Microservice" cmd /k "cd resta && npm start"

echo [3/5] Iniciando microservicio de Multiplicacion (Puerto 3003)...
start "Multiplicacion Microservice" cmd /k "cd multiplicacion && npm start"

echo [4/5] Iniciando microservicio de Division (Puerto 3004)...
start "Division Microservice" cmd /k "cd division && npm start"

echo [5/5] Iniciando Frontend React (Puerto 3000)...
start "Frontend React" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo    TODOS LOS SERVICIOS INICIADOS
echo ========================================
echo.
echo Servicios ejecutandose:
echo - Suma: http://localhost:3001
echo - Resta: http://localhost:3002
echo - Multiplicacion: http://localhost:3003
echo - Division: http://localhost:3004
echo - Frontend: http://localhost:3000
echo.
echo Documentacion Swagger:
echo - Suma: http://localhost:3001/api-docs
echo - Resta: http://localhost:3002/api-docs
echo - Multiplicacion: http://localhost:3003/api-docs
echo - Division: http://localhost:3004/api-docs
echo.
echo Presiona cualquier tecla para abrir el navegador...
pause >nul

echo Abriendo navegador en http://localhost:3000...
start http://localhost:3000

echo.
echo Para detener todos los servicios, cierra las ventanas de comandos que se abrieron.
echo.
pause






