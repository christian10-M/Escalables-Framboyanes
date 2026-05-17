const router = require('express').Router();
const ctrl = require('../controllers/competencias.controller');
const { verificarToken, soloAdmin } = require('../middleware/auth.middleware');

router.get('/',       ctrl.getAll);
router.get('/:id',    ctrl.getOne);
router.post('/',      verificarToken, soloAdmin, ctrl.crear);
router.put('/:id',    verificarToken, soloAdmin, ctrl.actualizar);
router.delete('/:id', verificarToken, soloAdmin, ctrl.eliminar);

module.exports = router;