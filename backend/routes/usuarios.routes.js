const router = require('express').Router();
const Usuario = require('../models/Usuario');
const { verificarToken, soloAdmin } = require('../middleware/auth.middleware');

// Listar todos los usuarios
router.get('/', verificarToken, soloAdmin, async (req, res) => {
  const usuarios = await Usuario.find().select('-password');
  res.json(usuarios);
});

// Cambiar rol
router.put('/:id/rol', verificarToken, soloAdmin, async (req, res) => {
  try {
    const u = await Usuario.findByIdAndUpdate(
      req.params.id,
      { rol: req.body.rol },
      { new: true }
    ).select('-password');
    res.json(u);
  } catch(e) { res.status(400).json({ mensaje: e.message }); }
});

// Eliminar usuario
router.delete('/:id', verificarToken, soloAdmin, async (req, res) => {
  await Usuario.findByIdAndDelete(req.params.id);
  res.json({ mensaje: 'Usuario eliminado' });
});

module.exports = router;