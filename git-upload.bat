@echo off
echo ========================================
echo    SUBIR PROYECTO A GITHUB
echo ========================================
echo.

echo IMPORTANTE:
echo - Ya debes haber creado el repositorio en GitHub
echo - Debes reemplazar TU_USUARIO en este archivo
echo.

pause

echo Verificando Git...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Git no esta instalado
    echo Por favor instala Git desde: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo.
echo Git encontrado
echo.

echo Verificando si Git ya fue inicializado...
if exist ".git" (
    echo Git ya esta inicializado
) else (
    echo Inicializando Git...
    git init
)

echo.
echo Verificando remoto...
git remote -v >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo Configurando remoto de GitHub...
    echo IMPORTANTE: Reemplaza TU_USUARIO con tu usuario de GitHub
    git remote add origin https://github.com/TU_USUARIO/mathematical-microservices.git
    echo.
    echo Por favor edita este archivo (.bat) y reemplaza TU_USUARIO con tu usuario real
    echo Luego ejecuta este script nuevamente
    pause
    exit /b 1
)

echo.
echo Verificando archivos...
git status

echo.
echo Agregando archivos...
git add .

echo.
echo Haciendo commit...
git commit -m "Initial commit: Sistema completo de microservicios matematicos con CRUD"

echo.
echo Configurando rama main...
git branch -M main

echo.
echo Subiendo a GitHub...
echo (Puede pedirte usuario y password)
git push -u origin main

echo.
echo ========================================
echo    COMPLETADO
echo ========================================
echo.
echo Tu proyecto deberia estar en GitHub ahora!
echo Verifica en: https://github.com/TU_USUARIO/mathematical-microservices
echo.
pause

