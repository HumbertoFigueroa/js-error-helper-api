const app = require('./app');

const PORT = process.env.PORT || 3000;

// server.js solo se encarga de levantar el servidor.
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
