const Jugador = require('../models/Jugador');

exports.getAll = async (req, res) => {
  const jugadores = await Jugador.find({ activo: true });
  res.json(jugadores);
};

exports.getOne = async (req, res) => {
  const j = await Jugador.findById(req.params.id);
  if (!j) return res.status(404).json({ mensaje: 'No encontrado' });
  res.json(j);
};

exports.crear = async (req, res) => {
  try {
    const j = await Jugador.create(req.body);
    res.status(201).json(j);
  } catch (e) { res.status(400).json({ mensaje: e.message }); }
};

exports.actualizar = async (req, res) => {
  try {
    const j = await Jugador.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(j);
  } catch (e) { res.status(400).json({ mensaje: e.message }); }
};

exports.eliminar = async (req, res) => {
  await Jugador.findByIdAndUpdate(req.params.id, { activo: false });
  res.json({ mensaje: 'Jugador eliminado' });
};