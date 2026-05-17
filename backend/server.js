const express = require('express');
const cors = require('cors');
require('dotenv').config();
const conectarDB = require('./config/db');

const app = express();
conectarDB();

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth',         require('./routes/auth.routes'));
app.use('/api/jugadores',    require('./routes/jugadores.routes'));
app.use('/api/competencias', require('./routes/competencias.routes'));
app.use('/api/partidos',     require('./routes/partidos.routes'));
app.use('/api/noticias',     require('./routes/noticias.routes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));