const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000; // El PaaS indica el puerto con una variable de entorno

app.get('/', (req, res) => {
  res.json({
    missatge: 'Hola des del cloud!',
    model: 'PaaS',
    plataforma: process.env.RENDER ? 'Render.com' : 'Local',
    timestamp: new Date().toISOString()
  });
});

// Permite que la plataforma compruebe que la aplicación funciona
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => console.log(`Servidor escoltant al port ${PORT}`));
