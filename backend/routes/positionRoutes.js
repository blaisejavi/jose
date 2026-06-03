const router = require('express').Router();
const ctrl = require('../controllers/deptPosController');
const { requireAuth } = require('../middleware/authMiddleware');
const { positionRules, idParamRule, validate } = require('../middleware/validation');

router.use(requireAuth);
router.get('/',       ctrl.getPos);
router.post('/',      positionRules, validate, ctrl.createPos);
router.put('/:id',    idParamRule, positionRules, validate, ctrl.updatePos);
router.delete('/:id', idParamRule, validate, ctrl.deletePos);

module.exports = router;
