# Microservicio de Multiplicación

## Descripción
Microservicio para realizar operaciones de multiplicación con resilencia dual (MySQL + MongoDB).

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

### POST /multiplicacion
Realizar multiplicación enviando datos en el body:
```json
{
  "dato_a": 4,
  "dato_b": 5
}
```

### GET /multiplicacion/query?a=4&b=5
Realizar multiplicación usando query parameters.

### GET /multiplicacion
Obtener historial de operaciones (opcional: ?limit=10).

### DELETE /multiplicacion/:id
Eliminar operación por ID.

### GET /health
Verificar estado del servicio y conexiones a base de datos.

## Documentación Swagger
http://localhost:3003/api-docs

## Puerto
3003

## Base de Datos
- **MySQL**: Tabla `multiplicacion_operations`
- **MongoDB**: Colección `multiplicacion_operations`

## Estructura de Datos
```json
{
  "tipo_operacion": "multiplicacion",
  "dato_a": 4,
  "dato_b": 5,
  "resultado": 20,
  "fecha": "2024-01-01T00:00:00.000Z"
}
```


