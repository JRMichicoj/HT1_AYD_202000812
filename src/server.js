const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api', (req, res) => {
  res.json({
    nombre: 'José',
    carnet: '202000812',
    album: 'Starlight'
  });
});

app.listen(PORT, () => {
  console.log(`API en http://localhost:${PORT}/api`);
});
