# 🎨 Frontend React - Operaciones Matemáticas

## Descripción
Frontend moderno desarrollado en React para el sistema de microservicios de operaciones matemáticas.

## Características
- ✅ **Interfaz moderna** con Bootstrap
- ✅ **CRUD completo** de operaciones
- ✅ **Historial en tiempo real** de operaciones
- ✅ **Monitoreo de servicios** con health checks
- ✅ **Operaciones por formulario** y URL
- ✅ **Responsive design** para todos los dispositivos
- ✅ **Notificaciones** con react-toastify

## Tecnologías Utilizadas
- **React 18** - Framework principal
- **React Router** - Navegación
- **Bootstrap 5** - Diseño y componentes
- **Axios** - Cliente HTTP
- **React Toastify** - Notificaciones

## Instalación
```bash
cd frontend
npm install
```

## Ejecución
```bash
npm start
```

## Estructura de Componentes

### 🧮 OperationForm
- Formulario para realizar operaciones
- Validación de entrada
- Soporte para todos los tipos de operación
- Resultados en tiempo real

### 📊 History
- Vista de operaciones recientes
- Filtrado por tipo de operación
- Eliminación de operaciones
- Actualización automática

### 🔧 ServiceStatus
- Monitoreo de microservicios
- Estado de conexiones a BD
- Enlaces a documentación Swagger
- Health checks automáticos

## Rutas Disponibles

| Ruta | Descripción | Componente |
|------|-------------|------------|
| `/` | Calculadora principal | OperationForm + History |
| `/history` | Historial completo | History |
| `/status` | Estado de servicios | ServiceStatus |

## Funcionalidades

### ✅ Calculadora
- **Formulario intuitivo** para operaciones matemáticas
- **Validación de entrada** en tiempo real
- **Soporte completo** para suma, resta, multiplicación y división
- **Resultados inmediatos** con feedback visual
- **Operaciones por URL** con query parameters

### ✅ Historial
- **Vista cronológica** de operaciones recientes
- **Filtrado por tipo** de operación
- **Eliminación individual** de operaciones
- **Actualización automática** cada 30 segundos
- **Paginación** con límite configurable

### ✅ Monitoreo
- **Estado en tiempo real** de todos los microservicios
- **Verificación de conexiones** a bases de datos
- **Enlaces directos** a documentación Swagger
- **Health checks automáticos** cada 10 segundos
- **Alertas visuales** para servicios offline

## Configuración

### Variables de Entorno
El frontend se conecta automáticamente a los microservicios en:
- Suma: http://localhost:3001
- Resta: http://localhost:3002
- Multiplicación: http://localhost:3003
- División: http://localhost:3004

### Proxy Configuration
El `package.json` incluye configuración de proxy para desarrollo:
```json
{
  "proxy": "http://localhost:3001"
}
```

## Estilos y Diseño

### 🎨 CSS Personalizado
- **Animaciones suaves** para transiciones
- **Hover effects** en tarjetas y botones
- **Loading spinners** para estados de carga
- **Color coding** por tipo de operación
- **Responsive grid** para todos los tamaños

### 🎯 Componentes Bootstrap
- **Cards** para secciones principales
- **Tables** para historial de operaciones
- **Alerts** para notificaciones
- **Badges** para estados y contadores
- **Buttons** con variantes y tamaños

## API Integration

### 🔗 Conexión a Microservicios
```javascript
// Ejemplo de llamada a API
const response = await axios.post(`http://localhost:${port}/${operation}`, {
  dato_a: numberA,
  dato_b: numberB
});
```

### 📡 Health Checks
```javascript
// Verificación de estado de servicios
const healthResponse = await axios.get(`http://localhost:${port}/health`);
```

### 🗑️ CRUD Operations
```javascript
// Eliminar operación
await axios.delete(`http://localhost:${port}/${service}/${id}`);
```

## Notificaciones

### ✅ Toast Notifications
- **Éxito**: Operaciones completadas
- **Error**: Errores de validación o conexión
- **Info**: Estados de carga y actualización
- **Warning**: Servicios offline

### 🔄 Auto-refresh
- **Historial**: Actualización cada 30 segundos
- **Estado**: Verificación cada 10 segundos
- **Servicios**: Health checks automáticos

## Responsive Design

### 📱 Mobile First
- **Breakpoints**: xs, sm, md, lg, xl
- **Grid system**: Bootstrap responsive grid
- **Touch friendly**: Botones y controles optimizados
- **Performance**: Carga optimizada para móviles

### 💻 Desktop
- **Multi-column layout** para pantallas grandes
- **Hover effects** para interacciones
- **Keyboard navigation** para accesibilidad
- **Full feature set** en todas las resoluciones

## Desarrollo

### 🛠️ Scripts Disponibles
```bash
npm start          # Servidor de desarrollo
npm run build      # Build de producción
npm test           # Ejecutar tests
npm run eject      # Eject de configuración
```

### 🔧 Hot Reload
- **Cambios automáticos** en desarrollo
- **Estado preservado** durante recargas
- **Error boundaries** para debugging
- **Console logging** para desarrollo

## Despliegue

### 📦 Build de Producción
```bash
npm run build
```

### 🌐 Servidor Estático
El build genera archivos estáticos en `build/` que pueden ser servidos por cualquier servidor web.

### 🔒 Variables de Entorno
Para producción, configurar las URLs de los microservicios en variables de entorno.

## Troubleshooting

### ❌ Servicios no conectan
1. Verificar que los microservicios estén ejecutándose
2. Verificar que los puertos estén libres
3. Revisar la consola del navegador
4. Verificar CORS en los microservicios

### 🐛 Errores de renderizado
1. Verificar dependencias instaladas
2. Limpiar cache del navegador
3. Revisar console de errores
4. Verificar versiones de Node.js

### 📱 Problemas de responsive
1. Verificar viewport meta tag
2. Revisar CSS de Bootstrap
3. Probar en diferentes dispositivos
4. Verificar breakpoints

## Contribución

### 🚀 Desarrollo Local
1. Clonar el repositorio
2. Instalar dependencias: `npm install`
3. Iniciar microservicios
4. Ejecutar frontend: `npm start`

### 🔄 Flujo de Trabajo
1. Crear feature branch
2. Implementar cambios
3. Probar funcionalidad
4. Commit y push
5. Crear pull request

## Licencia
MIT License - Ver archivo LICENSE para detalles.






