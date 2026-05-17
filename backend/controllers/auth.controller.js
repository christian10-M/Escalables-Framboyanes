const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registro = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    const existe = await Usuario.findOne({ email });
    if (existe) return res.status(400).json({ mensaje: 'Email ya registrado' });

    const hash = await bcrypt.hash(password, 10);
    const usuario = await Usuario.create({ nombre, email, password: hash });
    res.status(201).json({ mensaje: 'Usuario creado', id: usuario._id });
  } catch (e) {
    res.status(500).json({ mensaje: e.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const usuario = await Usuario.findOne({ email });
    if (!usuario) return res.status(400).json({ mensaje: 'Credenciales incorrectas' });

    const ok = await bcrypt.compare(password, usuario.password);
    if (!ok) return res.status(400).json({ mensaje: 'Credenciales incorrectas' });

    const token = jwt.sign(
      { id: usuario._id, rol: usuario.rol, nombre: usuario.nombre },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    res.json({ token, rol: usuario.rol, nombre: usuario.nombre });
  } catch (e) {
    res.status(500).json({ mensaje: e.message });
  }
};