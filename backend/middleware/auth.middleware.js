const jwt = require('jsonwebtoken');

// Verifica que venga un token válido
const verificarToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ mensaje: 'Token requerido' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded;
    next();
  } catch {
    res.status(401).json({ mensaje: 'Token inválido' });
  }
};

// Solo deja pasar si es admin
const soloAdmin = (req, res, next) => {
  if (req.usuario?.rol !== 'admin') {
    return res.status(403).json({ mensaje: 'Solo administradores' });
  }
  next();
};

module.exports = { verificarToken, soloAdmin };