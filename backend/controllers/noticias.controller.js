const Noticia = require('../models/Noticia');

exports.getAll = async (req, res) => res.json(await Noticia.find().sort({ createdAt: -1 }));
exports.getOne = async (req, res) => {
  const n = await Noticia.findById(req.params.id);
  if (!n) return res.status(404).json({ mensaje: 'No encontrado' });
  res.json(n);
};
exports.crear = async (req, res) => {
  try { res.status(201).json(await Noticia.create(req.body)); }
  catch(e) { res.status(400).json({ mensaje: e.message }); }
};
exports.actualizar = async (req, res) => {
  try { res.json(await Noticia.findByIdAndUpdate(req.params.id, req.body, { new: true })); }
  catch(e) { res.status(400).json({ mensaje: e.message }); }
};
exports.eliminar = async (req, res) => {
  await Noticia.findByIdAndDelete(req.params.id);
  res.json({ mensaje: 'Eliminado' });
};