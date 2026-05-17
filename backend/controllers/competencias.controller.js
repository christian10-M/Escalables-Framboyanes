const Competencia = require('../models/Competencia');

exports.getAll    = async (req, res) => res.json(await Competencia.find());
exports.getOne    = async (req, res) => {
  const c = await Competencia.findById(req.params.id);
  if (!c) return res.status(404).json({ mensaje: 'No encontrado' });
  res.json(c);
};
exports.crear     = async (req, res) => {
  try { res.status(201).json(await Competencia.create(req.body)); }
  catch(e) { res.status(400).json({ mensaje: e.message }); }
};
exports.actualizar = async (req, res) => {
  try { res.json(await Competencia.findByIdAndUpdate(req.params.id, req.body, { new: true })); }
  catch(e) { res.status(400).json({ mensaje: e.message }); }
};
exports.eliminar  = async (req, res) => {
  await Competencia.findByIdAndDelete(req.params.id);
  res.json({ mensaje: 'Eliminado' });
};