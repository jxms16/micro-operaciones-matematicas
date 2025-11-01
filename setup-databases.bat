@echo off
echo ========================================
echo    CONFIGURACION DE BASES DE DATOS
echo    Sistema de Microservicios Matematicos
echo ========================================
echo.

echo IMPORTANTE: Asegurate de que XAMPP y MongoDB esten ejecutandose
echo.
echo XAMPP:
echo - Inicia XAMPP Control Panel
echo - Inicia Apache y MySQL
echo - MySQL debe estar en puerto 3306
echo.
echo MongoDB:
echo - Inicia MongoDB (mongod.exe)
echo - Debe estar en puerto 27017
echo.
echo Presiona cualquier tecla cuando hayas iniciado ambos servicios...
pause >nul

echo.
echo ========================================
echo    CONFIGURANDO MYSQL (XAMPP)
echo ========================================
echo.

echo Creando base de datos MySQL...
mysql -u root -e "CREATE DATABASE IF NOT EXISTS mathematical_operations;"
if %errorlevel% neq 0 (
    echo ERROR: No se pudo conectar a MySQL
    echo Asegurate de que XAMPP este ejecutandose y MySQL este iniciado
    echo.
    echo Comandos manuales para MySQL:
    echo 1. Abrir XAMPP Control Panel
    echo 2. Iniciar MySQL
    echo 3. Abrir MySQL Command Line
    echo 4. Ejecutar: CREATE DATABASE mathematical_operations;
    echo 5. Ejecutar: USE mathematical_operations;
    echo.
    pause
    exit /b 1
)

echo Creando tablas en MySQL...
mysql -u root mathematical_operations -e "
CREATE TABLE IF NOT EXISTS suma_operations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tipo_operacion VARCHAR(50),
    dato_a DECIMAL(10,2),
    dato_b DECIMAL(10,2),
    resultado DECIMAL(10,2),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS resta_operations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tipo_operacion VARCHAR(50),
    dato_a DECIMAL(10,2),
    dato_b DECIMAL(10,2),
    resultado DECIMAL(10,2),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS multiplicacion_operations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tipo_operacion VARCHAR(50),
    dato_a DECIMAL(10,2),
    dato_b DECIMAL(10,2),
    resultado DECIMAL(10,2),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS division_operations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tipo_operacion VARCHAR(50),
    dato_a DECIMAL(10,2),
    dato_b DECIMAL(10,2),
    resultado DECIMAL(10,2),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
"

if %errorlevel% neq 0 (
    echo ERROR: No se pudieron crear las tablas en MySQL
    echo.
    echo Comandos manuales para MySQL:
    echo 1. Conectar: mysql -u root
    echo 2. Usar BD: USE mathematical_operations;
    echo 3. Crear tablas manualmente
    echo.
    pause
    exit /b 1
)

echo Base de datos MySQL configurada exitosamente
echo.

echo ========================================
echo    CONFIGURANDO MONGODB
echo ========================================
echo.

echo Creando colecciones en MongoDB...
mongosh --eval "
use mathematical_operations;
db.createCollection('suma_operations');
db.createCollection('resta_operations');
db.createCollection('multiplicacion_operations');
db.createCollection('division_operations');
print('Colecciones creadas exitosamente');
"
if %errorlevel% neq 0 (
    echo ERROR: No se pudo conectar a MongoDB
    echo Asegurate de que MongoDB este ejecutandose
    echo.
    echo Comandos manuales para MongoDB:
    echo 1. Abrir terminal/command prompt
    echo 2. Ejecutar: mongosh
    echo 3. Ejecutar: use mathematical_operations;
    echo 4. Ejecutar: db.createCollection('suma_operations');
    echo 5. Ejecutar: db.createCollection('resta_operations');
    echo 6. Ejecutar: db.createCollection('multiplicacion_operations');
    echo 7. Ejecutar: db.createCollection('division_operations');
    echo.
    pause
    exit /b 1
)

echo Colecciones MongoDB creadas exitosamente
echo.

echo ========================================
echo    CONFIGURACION COMPLETADA
echo ========================================
echo.
echo Bases de datos configuradas:
echo - MySQL: mathematical_operations (Puerto 3306)
echo - MongoDB: mathematical_operations (Puerto 27017)
echo.
echo Tablas/Colecciones creadas:
echo - suma_operations
echo - resta_operations  
echo - multiplicacion_operations
echo - division_operations
echo.
echo Ahora puedes ejecutar: start-all-services.bat
echo.
pause