# Microservicio de División

## Descripción
Microservicio para realizar operaciones de división con resilencia dual (MySQL + MongoDB).

## Características
- ✅ API REST con documentación Swagger
- ✅ Base de datos dual (MySQL + MongoDB) para resilencia
- ✅ Operaciones por body y query parameters
- ✅ CRUD completo de operaciones
- ✅ Health check endpoint
- ✅ Validación de división por cero

## Instalación
```bash
npm install
```

## Ejecución
```bash
npm start
```

## Endpoints

### POST /division
Realizar división enviando datos en el body:
```json
{
  "dato_a": 15,
  "dato_b": 3
}
```

### GET /division/query?a=15&b=3
Realizar división usando query parameters.

### GET /division
Obtener historial de operaciones (opcional: ?limit=10).

### DELETE /division/:id
Eliminar operación por ID.

### GET /health
Verificar estado del servicio y conexiones a base de datos.

## Documentación Swagger
http://localhost:3004/api-docs

## Puerto
3004

## Base de Datos
- **MySQL**: Tabla `division_operations`
- **MongoDB**: Colección `division_operations`

## Estructura de Datos
```json
{
  "tipo_operacion": "division",
  "dato_a": 15,
  "dato_b": 3,
  "resultado": 5,
  "fecha": "2024-01-01T00:00:00.000Z"
}
```

## Validaciones
- ✅ Verificación de división por cero
- ✅ Validación de tipos de datos
- ✅ Manejo de errores robusto



