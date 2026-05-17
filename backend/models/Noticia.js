const mongoose = require('mongoose');

const noticiaSchema = new mongoose.Schema({
  titulo:      { type: String, required: true },
  contenido:   { type: String, required: true },
  categoria:   { type: String, enum: ['general', 'fichaje', 'partido', 'multimedia'], default: 'general' },
  imagen:      String,
  destacada:   { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Noticia', noticiaSchema);