const mongoose = require('mongoose');

const jugadorSchema = new mongoose.Schema({
  nombre:             { type: String, required: true },
  apodo:              String,
  posicion:           String,
  posicionesSecundarias: [String],
  dorsal:             Number,
  fechaNacimiento:    Date,
  nacionalidad:       String,
  pieDominante:       String,
  altura:             Number,
  peso:               Number,
  imagen:             String,
  activo:             { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Jugador', jugadorSchema);