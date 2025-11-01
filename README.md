# 🧮 Sistema de Microservicios para Operaciones Matemáticas

## 📋 Descripción
Sistema completo de microservicios para operaciones matemáticas básicas (suma, resta, multiplicación, división) con arquitectura resiliente, frontend React y documentación Swagger.

## 🏗️ Arquitectura
- **4 Microservicios** independientes (Node.js/Express)
- **Frontend React** con interfaz moderna
- **Base de datos dual** (MySQL + MongoDB para resilencia)
- **Documentación Swagger** para cada microservicio
- **Scripts automatizados** para instalación y ejecución

## 🚀 Características Principales

### ✅ Microservicios
- **Suma** (Puerto 3001) - Operaciones de suma
- **Resta** (Puerto 3002) - Operaciones de resta  
- **Multiplicación** (Puerto 3003) - Operaciones de multiplicación
- **División** (Puerto 3004) - Operaciones de división

### ✅ Frontend React
- Interfaz moderna y responsiva
- CRUD completo de operaciones
- Historial de operaciones recientes
- Monitoreo de estado de servicios
- Operaciones por formulario y URL

### ✅ Base de Datos Resiliente
- **MySQL** (XAMPP) - Base de datos principal
- **MongoDB** - Base de datos de respaldo
- Sincronización automática entre ambas

### ✅ Documentación
- Swagger UI para cada microservicio
- README detallado por servicio
- Documentación de API completa

## 📁 Estructura del Proyecto
```
mathematical-microservices/
├── suma/                    # Microservicio de Suma
│   ├── server.js
│   ├── package.json
│   └── README.md
├── resta/                   # Microservicio de Resta
│   ├── server.js
│   ├── package.json
│   └── README.md
├── multiplicacion/          # Microservicio de Multiplicación
│   ├── server.js
│   ├── package.json
│   └── README.md
├── division/                # Microservicio de División
│   ├── server.js
│   ├── package.json
│   └── README.md
├── frontend/                # Frontend React
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── install-dependencies.bat # Script de instalación
├── start-all-services.bat  # Script de inicio
├── setup-databases.bat     # Script de configuración de BD
├── stop-all-services.bat    # Script de parada
└── README.md               # Este archivo
```

## 🛠️ Instalación y Configuración

### Prerrequisitos
- **Node.js** (v16 o superior)
- **XAMPP** (para MySQL)
- **MongoDB** (local)
- **Git** (opcional)

### 1. Configuración de Bases de Datos
```bash
# Ejecutar script de configuración
setup-databases.bat
```

### 2. Instalación de Dependencias
```bash
# Instalar todas las dependencias
install-dependencies.bat
```

### 3. Iniciar Servicios
```bash
# Iniciar todos los microservicios
start-all-services.bat
```

## 🌐 URLs y Puertos

### Microservicios
| Servicio | Puerto | URL | Swagger |
|----------|--------|-----|---------|
| Suma | 3001 | http://localhost:3001 | http://localhost:3001/api-docs |
| Resta | 3002 | http://localhost:3002 | http://localhost:3002/api-docs |
| Multiplicación | 3003 | http://localhost:3003 | http://localhost:3003/api-docs |
| División | 3004 | http://localhost:3004 | http://localhost:3004/api-docs |

### Frontend
- **URL Principal**: http://localhost:3000
- **Calculadora**: http://localhost:3000
- **Historial**: http://localhost:3000/history
- **Estado**: http://localhost:3000/status

## 📚 Uso de la API

### Operaciones por Body (POST)
```bash
# Suma
curl -X POST http://localhost:3001/suma \
  -H "Content-Type: application/json" \
  -d '{"dato_a": 5, "dato_b": 3}'

# Resta
curl -X POST http://localhost:3002/resta \
  -H "Content-Type: application/json" \
  -d '{"dato_a": 10, "dato_b": 3}'
```

### Operaciones por Query Parameters (GET)
```bash
# Multiplicación
curl "http://localhost:3003/multiplicacion/query?a=4&b=5"

# División
curl "http://localhost:3004/division/query?a=15&b=3"
```

### Obtener Historial
```bash
# Historial de suma
curl http://localhost:3001/suma?limit=10
```

### Health Check
```bash
# Verificar estado del servicio
curl http://localhost:3001/health
```

## 🗄️ Base de Datos

### MySQL (XAMPP)
- **Host**: localhost:3306
- **Usuario**: root
- **Contraseña**: (vacía)
- **Base de datos**: mathematical_operations

### MongoDB
- **Host**: localhost:27017
- **Base de datos**: mathematical_operations
- **Colecciones**: suma_operations, resta_operations, multiplicacion_operations, division_operations

## 🔧 Scripts Disponibles

### Scripts de Instalación
- `install-dependencies.bat` - Instala todas las dependencias
- `setup-databases.bat` - Configura las bases de datos

### Scripts de Ejecución
- `start-all-services.bat` - Inicia todos los servicios
- `stop-all-services.bat` - Detiene todos los servicios

## 🎯 Características del Frontend

### ✅ Calculadora
- Formulario intuitivo para operaciones
- Soporte para todos los tipos de operación
- Validación de entrada
- Resultados en tiempo real

### ✅ Historial
- Vista de operaciones recientes
- Filtrado por tipo de operación
- Eliminación de operaciones
- Actualización automática

### ✅ Monitoreo
- Estado de servicios en tiempo real
- Verificación de conexiones a BD
- Enlaces a documentación Swagger
- Health checks automáticos

## 🛡️ Resilencia

### Base de Datos Dual
- **MySQL**: Base de datos principal
- **MongoDB**: Base de datos de respaldo
- **Sincronización**: Automática en ambas direcciones
- **Fallback**: Si una BD falla, usa la otra

### Manejo de Errores
- Validación de entrada
- Manejo de división por cero
- Timeouts y reconexiones
- Logs detallados

## 📖 Documentación

### Swagger UI
Cada microservicio incluye documentación interactiva:
- http://localhost:3001/api-docs (Suma)
- http://localhost:3002/api-docs (Resta)
- http://localhost:3003/api-docs (Multiplicación)
- http://localhost:3004/api-docs (División)

### README por Servicio
Cada microservicio incluye su propio README con:
- Descripción específica
- Endpoints disponibles
- Ejemplos de uso
- Configuración

## 🚨 Solución de Problemas

### Servicios no inician
1. Verificar que XAMPP esté ejecutándose
2. Verificar que MongoDB esté ejecutándose
3. Verificar que los puertos estén libres
4. Ejecutar `install-dependencies.bat`

### Errores de base de datos
1. Verificar conexión a MySQL (XAMPP)
2. Verificar conexión a MongoDB
3. Ejecutar `setup-databases.bat`
4. Verificar credenciales

### Frontend no carga
1. Verificar que el puerto 3000 esté libre
2. Verificar que los microservicios estén ejecutándose
3. Revisar la consola del navegador

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👥 Autores

- **Sistema de Microservicios Matemáticos** - *Desarrollo completo*

## 🙏 Agradecimientos

- Express.js por el framework web
- React por el frontend
- Bootstrap por el diseño
- Swagger por la documentación
- XAMPP y MongoDB por las bases de datos






