const router = require('express').Router();
const ctrl = require('../controllers/jugadores.controller');
const { verificarToken, soloAdmin } = require('../middleware/auth.middleware');

router.get('/',         ctrl.getAll);           // público
router.get('/:id',      ctrl.getOne);           // público
router.post('/',        verificarToken, soloAdmin, ctrl.crear);
router.put('/:id',      verificarToken, soloAdmin, ctrl.actualizar);
router.delete('/:id',   verificarToken, soloAdmin, ctrl.eliminar);

module.exports = router;