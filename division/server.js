const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const mysql = require('mysql2/promise');
const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();

const app = express();
const PORT = 3004;

// Middleware
app.use(cors());
app.use(express.json());

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'División Microservice API',
      version: '1.0.0',
      description: 'API para operaciones de división con resilencia dual (MySQL + MongoDB)',
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
        description: 'Servidor de desarrollo',
      },
    ],
  },
  apis: ['./server.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Database connections
let mysqlConnection;
let mongoClient;
let mongoDb;

// MySQL connection
async function connectMySQL() {
  try {
    mysqlConnection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'mathematical_operations'
    });
    console.log('✅ MySQL conectado');
  } catch (error) {
    console.log('❌ Error MySQL:', error.message);
  }
}

// MongoDB connection
async function connectMongoDB() {
  try {
    mongoClient = new MongoClient('mongodb://localhost:27017');
    await mongoClient.connect();
    mongoDb = mongoClient.db('mathematical_operations');
    console.log('✅ MongoDB conectado');
  } catch (error) {
    console.log('❌ Error MongoDB:', error.message);
  }
}

// Initialize databases
async function initializeDatabases() {
  await connectMySQL();
  await connectMongoDB();
  
  // Create tables if they don't exist
  if (mysqlConnection) {
    try {
      await mysqlConnection.execute(`
        CREATE TABLE IF NOT EXISTS division_operations (
          id INT AUTO_INCREMENT PRIMARY KEY,
          tipo_operacion VARCHAR(50),
          dato_a DECIMAL(10,2),
          dato_b DECIMAL(10,2),
          resultado DECIMAL(10,2),
          fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
    } catch (error) {
      console.log('Error creando tabla MySQL:', error.message);
    }
  }
}

/**
 * @swagger
 * /division:
 *   post:
 *     summary: Realizar operación de división
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               dato_a:
 *                 type: number
 *                 description: Dividendo
 *               dato_b:
 *                 type: number
 *                 description: Divisor
 *     responses:
 *       200:
 *         description: Operación exitosa
 *       400:
 *         description: Error de división por cero
 */
app.post('/division', async (req, res) => {
  try {
    const { dato_a, dato_b } = req.body;
    
    if (typeof dato_a !== 'number' || typeof dato_b !== 'number') {
      return res.status(400).json({ error: 'Los datos deben ser números' });
    }

    if (dato_b === 0) {
      return res.status(400).json({ error: 'No se puede dividir por cero' });
    }

    const resultado = dato_a / dato_b;
    const operacion = {
      tipo_operacion: 'division',
      dato_a,
      dato_b,
      resultado,
      fecha: new Date()
    };

    // Save to MySQL
    if (mysqlConnection) {
      try {
        await mysqlConnection.execute(
          'INSERT INTO division_operations (tipo_operacion, dato_a, dato_b, resultado) VALUES (?, ?, ?, ?)',
          ['division', dato_a, dato_b, resultado]
        );
      } catch (error) {
        console.log('Error guardando en MySQL:', error.message);
      }
    }

    // Save to MongoDB
    if (mongoDb) {
      try {
        await mongoDb.collection('division_operations').insertOne(operacion);
      } catch (error) {
        console.log('Error guardando en MongoDB:', error.message);
      }
    }

    res.json({ resultado, operacion: 'division' });
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

/**
 * @swagger
 * /division:
 *   get:
 *     summary: Obtener historial de operaciones de división
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Número máximo de resultados
 *     responses:
 *       200:
 *         description: Lista de operaciones
 */
app.get('/division', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    let operations = [];

    // Try MySQL first
    if (mysqlConnection) {
      try {
        const [rows] = await mysqlConnection.execute(
          'SELECT * FROM division_operations ORDER BY fecha DESC LIMIT ?',
          [limit]
        );
        operations = rows.map(r => ({ ...r, source: 'mysql' }));
      } catch (error) {
        console.log('Error consultando MySQL:', error.message);
      }
    }

    // If MySQL fails, try MongoDB
    if (operations.length === 0 && mongoDb) {
      try {
        const mongoOps = await mongoDb.collection('division_operations')
          .find({})
          .sort({ fecha: -1 })
          .limit(limit)
          .toArray();
        operations = mongoOps.map(doc => ({
          id: doc._id?.toString(),
          tipo_operacion: doc.tipo_operacion,
          dato_a: doc.dato_a,
          dato_b: doc.dato_b,
          resultado: doc.resultado,
          fecha: doc.fecha,
          source: 'mongo'
        }));
      } catch (error) {
        console.log('Error consultando MongoDB:', error.message);
      }
    }

    res.json(operations);
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

/**
 * @swagger
 * /division/{id}:
 *   put:
 *     summary: Actualizar operación por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: source
 *         required: false
 *         schema:
 *           type: string
 *           enum: [mysql, mongo]
 *         description: Fuente de datos para actualizar (mysql o mongo)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               dato_a:
 *                 type: number
 *                 description: Dividendo
 *               dato_b:
 *                 type: number
 *                 description: Divisor
 *     responses:
 *       200:
 *         description: Operación actualizada
 *       400:
 *         description: Error de división por cero
 *       404:
 *         description: Operación no encontrada
 */
app.put('/division/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { source } = req.query;
    const { dato_a, dato_b } = req.body;

    if (typeof dato_a !== 'number' || typeof dato_b !== 'number') {
      return res.status(400).json({ error: 'Los datos deben ser números' });
    }

    if (dato_b === 0) {
      return res.status(400).json({ error: 'No se puede dividir por cero' });
    }

    const resultado = dato_a / dato_b;
    const operacion = {
      tipo_operacion: 'division',
      dato_a,
      dato_b,
      resultado,
      fecha: new Date()
    };

    let updated = false;

    // Update in MySQL
    if (mysqlConnection && (!source || source === 'mysql') && !/^[a-f0-9]{24}$/i.test(id)) {
      try {
        const [result] = await mysqlConnection.execute(
          'UPDATE division_operations SET dato_a = ?, dato_b = ?, resultado = ?, fecha = ? WHERE id = ?',
          [dato_a, dato_b, resultado, new Date(), id]
        );
        if (result.affectedRows > 0) updated = true;
      } catch (error) {
        console.log('Error actualizando en MySQL:', error.message);
      }
    }

    // Update in MongoDB
    if (mongoDb && (!source || source === 'mongo' || /^[a-f0-9]{24}$/i.test(id))) {
      try {
        const result = await mongoDb.collection('division_operations').updateOne(
          { _id: new ObjectId(id) },
          { $set: operacion }
        );
        if (result.modifiedCount > 0) updated = true;
      } catch (error) {
        console.log('Error actualizando en MongoDB:', error.message);
      }
    }

    if (updated) {
      res.json({ message: 'Operación actualizada', resultado, operacion: 'division' });
    } else {
      res.status(404).json({ error: 'Operación no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

/**
 * @swagger
 * /division/{id}:
 *   delete:
 *     summary: Eliminar operación por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: source
 *         required: false
 *         schema:
 *           type: string
 *           enum: [mysql, mongo]
 *         description: Fuente de datos para eliminar (mysql o mongo)
 *     responses:
 *       200:
 *         description: Operación eliminada
 */
app.delete('/division/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { source } = req.query;
    let deleted = false;

    // Delete from MySQL (when id is numeric or source indicates mysql)
    if (mysqlConnection && (!source || source === 'mysql') && !/^[a-f0-9]{24}$/i.test(id)) {
      try {
        const [result] = await mysqlConnection.execute(
          'DELETE FROM division_operations WHERE id = ?',
          [id]
        );
        if (result.affectedRows > 0) deleted = true;
      } catch (error) {
        console.log('Error eliminando de MySQL:', error.message);
      }
    }

    // Delete from MongoDB (when id looks like ObjectId or source indicates mongo)
    if (mongoDb && (!source || source === 'mongo' || /^[a-f0-9]{24}$/i.test(id))) {
      try {
        const result = await mongoDb.collection('division_operations').deleteOne({ _id: new ObjectId(id) });
        if (result.deletedCount > 0) deleted = true;
      } catch (error) {
        console.log('Error eliminando de MongoDB:', error.message);
      }
    }

    if (deleted) {
      res.json({ message: 'Operación eliminada' });
    } else {
      res.status(404).json({ error: 'Operación no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

/**
 * @swagger
 * /division/query:
 *   get:
 *     summary: Realizar división con query parameters
 *     parameters:
 *       - in: query
 *         name: a
 *         required: true
 *         schema:
 *           type: number
 *         description: Dividendo
 *       - in: query
 *         name: b
 *         required: true
 *         schema:
 *           type: number
 *         description: Divisor
 *     responses:
 *       200:
 *         description: Resultado de la división
 *       400:
 *         description: Error de división por cero
 */
app.get('/division/query', async (req, res) => {
  try {
    const { a, b } = req.query;
    
    if (!a || !b) {
      return res.status(400).json({ error: 'Parámetros a y b son requeridos' });
    }

    const dato_a = parseFloat(a);
    const dato_b = parseFloat(b);

    if (isNaN(dato_a) || isNaN(dato_b)) {
      return res.status(400).json({ error: 'Los parámetros deben ser números válidos' });
    }

    if (dato_b === 0) {
      return res.status(400).json({ error: 'No se puede dividir por cero' });
    }

    const resultado = dato_a / dato_b;
    const operacion = {
      tipo_operacion: 'division',
      dato_a,
      dato_b,
      resultado,
      fecha: new Date()
    };

    // Save to both databases
    if (mysqlConnection) {
      try {
        await mysqlConnection.execute(
          'INSERT INTO division_operations (tipo_operacion, dato_a, dato_b, resultado) VALUES (?, ?, ?, ?)',
          ['division', dato_a, dato_b, resultado]
        );
      } catch (error) {
        console.log('Error guardando en MySQL:', error.message);
      }
    }

    if (mongoDb) {
      try {
        await mongoDb.collection('division_operations').insertOne(operacion);
      } catch (error) {
        console.log('Error guardando en MongoDB:', error.message);
      }
    }

    res.json({ resultado, operacion: 'division' });
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'division',
    port: PORT,
    databases: {
      mysql: mysqlConnection ? 'connected' : 'disconnected',
      mongodb: mongoDb ? 'connected' : 'disconnected'
    }
  });
});

// Initialize and start server
initializeDatabases().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Microservicio de División ejecutándose en puerto ${PORT}`);
    console.log(`📚 Documentación Swagger: http://localhost:${PORT}/api-docs`);
  });
});





