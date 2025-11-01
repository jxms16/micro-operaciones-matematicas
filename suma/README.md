# Microservicio de Suma

## Descripción
Microservicio para realizar operaciones de suma con resilencia dual (MySQL + MongoDB).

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

### POST /suma
Realizar suma enviando datos en el body:
```json
{
  "dato_a": 5,
  "dato_b": 3
}
```

### GET /suma/query?a=5&b=3
Realizar suma usando query parameters.

### GET /suma
Obtener historial de operaciones (opcional: ?limit=10).

### DELETE /suma/:id
Eliminar operación por ID.

### GET /health
Verificar estado del servicio y conexiones a base de datos.

## Documentación Swagger
http://localhost:3001/api-docs

## Puerto
3001

## Base de Datos
- **MySQL**: Tabla `suma_operations`
- **MongoDB**: Colección `suma_operations`

## Estructura de Datos
```json
{
  "tipo_operacion": "suma",
  "dato_a": 5,
  "dato_b": 3,
  "resultado": 8,
  "fecha": "2024-01-01T00:00:00.000Z"
}
```

