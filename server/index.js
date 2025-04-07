const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post('/api/calcular', (req, res) => {
  const { puntos, x } = req.body;
  const n = puntos.length;
  let coef = puntos.map(p => p[1]);

  for (let j = 1; j < n; j++) {
    for (let i = n - 1; i >= j; i--) {
      coef[i] = (coef[i] - coef[i - 1]) / (puntos[i][0] - puntos[i - j][0]);
    }
  }

  let resultado = coef[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    resultado = resultado * (x - puntos[i][0]) + coef[i];
  }

  res.json({ resultado });
});


const path = require("path");

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, "public")));

// Fallback para SPA
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});


app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});