const Partido = require('../models/Partido');

exports.getAll = async (req, res) => {
  const partidos = await Partido.find().populate('competencia', 'nombre tipo temporada');
  res.json(partidos);
};
exports.getOne = async (req, res) => {
  const p = await Partido.findById(req.params.id).populate('competencia');
  if (!p) return res.status(404).json({ mensaje: 'No encontrado' });
  res.json(p);
};
exports.crear = async (req, res) => {
  try { res.status(201).json(await Partido.create(req.body)); }
  catch(e) { res.status(400).json({ mensaje: e.message }); }
};
exports.actualizar = async (req, res) => {
  try { res.json(await Partido.findByIdAndUpdate(req.params.id, req.body, { new: true })); }
  catch(e) { res.status(400).json({ mensaje: e.message }); }
};
exports.eliminar = async (req, res) => {
  await Partido.findByIdAndDelete(req.params.id);
  res.json({ mensaje: 'Eliminado' });
};