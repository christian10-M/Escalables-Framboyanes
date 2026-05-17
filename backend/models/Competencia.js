const mongoose = require('mongoose');

const competenciaSchema = new mongoose.Schema({
  nombre:      { type: String, required: true },
  tipo:        { type: String, enum: ['Liga Futbol 11', 'Liga Futbol 7', 'Copa'], required: true },
  temporada:   { type: String, required: true }, // ej: "2025-2026"
  descripcion: String,
  imagen:      String,
  activa:      { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Competencia', competenciaSchema);