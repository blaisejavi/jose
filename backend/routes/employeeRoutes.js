const router = require('express').Router();
const ctrl = require('../controllers/employeeController');
const { requireAuth } = require('../middleware/authMiddleware');
const { employeeRules, idParamRule, validate } = require('../middleware/validation');

router.use(requireAuth);
router.get('/',      ctrl.getAll);
router.get('/:id',   idParamRule, validate, ctrl.getOne);
router.post('/',     employeeRules, validate, ctrl.create);
router.put('/:id',   idParamRule, employeeRules, validate, ctrl.update);
router.delete('/:id',idParamRule, validate, ctrl.remove);

module.exports = router;
