const express = require('express');
const errorRoutes = require('./routes/errorRoutes');

const app = express();

// express.json() permite que Express lea JSON enviado en el body.
app.use(express.json());

// Todas las rutas de errores comienzan con /api/errors.
app.use('/api/errors', errorRoutes);

// Ruta simple para comprobar que la API esta encendida.
app.get('/', (req, res) => {
  res.json({
    message: 'JS Error Helper API is running'
  });
});

// Middleware para rutas que no existen.
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found. Please check the URL and HTTP method.'
  });
});

// Middleware basico de errores.
app.use((error, req, res, next) => {
  console.error(error);

  // Si el JSON enviado esta mal escrito, respondemos con 400.
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({
      message: 'Invalid JSON. Please check the request body.'
    });
  }

  res.status(500).json({
    message: 'Something went wrong on the server.'
  });
});

module.exports = app;
