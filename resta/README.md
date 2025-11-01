# Microservicio de Resta

## Descripción
Microservicio para realizar operaciones de resta con resilencia dual (MySQL + MongoDB).

## Características
- ✅ API REST con documentación Swagger
- ✅ Base de datos dual (MySQL + MongoDB) para resilencia
- ✅ Operaciones por body y query parameters
- ✅ CRUD completo de operaciones
- ✅ Health check endpoint

## Instalación
```bash
npm install
```

## Ejecución
```bash
npm start
```

## Endpoints

### POST /resta
Realizar resta enviando datos en el body:
```json
{
  "dato_a": 10,
  "dato_b": 3
}
```

### GET /resta/query?a=10&b=3
Realizar resta usando query parameters.

### GET /resta
Obtener historial de operaciones (opcional: ?limit=10).

### DELETE /resta/:id
Eliminar operación por ID.

### GET /health
Verificar estado del servicio y conexiones a base de datos.

## Documentación Swagger
http://localhost:3002/api-docs

## Puerto
3002

## Base de Datos
- **MySQL**: Tabla `resta_operations`
- **MongoDB**: Colección `resta_operations`

## Estructura de Datos
```json
{
  "tipo_operacion": "resta",
  "dato_a": 10,
  "dato_b": 3,
  "resultado": 7,
  "fecha": "2024-01-01T00:00:00.000Z"
}
```

