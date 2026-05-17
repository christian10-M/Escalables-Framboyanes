const mongoose = require('mongoose');

const partidoSchema = new mongoose.Schema({
  competencia:  { type: mongoose.Schema.Types.ObjectId, ref: 'Competencia', required: true },
  rival:        { type: String, required: true },
  fecha:        { type: Date, required: true },
  lugar:        String,
  esLocal:      { type: Boolean, default: true },
  golesLocal:   Number,
  golesVisitante: Number,
  jugado:       { type: Boolean, default: false },
  destacado:    { type: Boolean, default: false },
  imagen:       String,
  estadisticas: {
    remates:         Number,
    rematesAlArco:   Number,
    faltas:          Number,
    tarjetasAmarillas: Number,
    tarjetasRojas:   Number,
    fueraDeJuego:    Number,
    tirosDeEsquina:  Number
  },
  eventos: [{
    minuto: Number,
    tipo:   { type: String, enum: ['gol', 'amarilla', 'roja', 'cambio'] },
    jugador: String,
    descripcion: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Partido', partidoSchema);