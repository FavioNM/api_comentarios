const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const datos = JSON.parse(fs.readFileSync('./datos.json', 'utf-8'));

app.get('/comentario', (req, res) => {
  const calificacion = parseFloat(req.query.calificacion);

  if (isNaN(calificacion)) {
    return res.json({ error: 'Manda una calificación válida' });
  }

  let lista;
  if (calificacion >= 9) {
    lista = datos.comentarios.excelente;
  } else if (calificacion >= 7) {
    lista = datos.comentarios.buena;
  } else if (calificacion >= 5) {
    lista = datos.comentarios.regular;
  } else {
    lista = datos.comentarios.malo;
  }

  const comentario = lista[Math.floor(Math.random() * lista.length)];

  res.json({ calificacion, comentario });
});

app.listen(3000, () => {
  console.log('API corriendo en http://localhost:3000');
});