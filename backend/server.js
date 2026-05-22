const express = require('express');
const cors = require('cors');
require('dotenv').config();
const conectarDB = require('./config/db');

const app = express();
conectarDB();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
// Rutas
app.use('/api/auth',         require('./routes/auth.routes'));
app.use('/api/jugadores',    require('./routes/jugadores.routes'));
app.use('/api/competencias', require('./routes/competencias.routes'));
app.use('/api/partidos',     require('./routes/partidos.routes'));
app.use('/api/noticias',     require('./routes/noticias.routes'));
app.use('/api/usuarios', require('./routes/usuarios.routes'));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));