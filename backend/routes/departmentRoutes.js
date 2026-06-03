const router = require('express').Router();
const ctrl = require('../controllers/deptPosController');
const { requireAuth } = require('../middleware/authMiddleware');
const { departmentRules, idParamRule, validate } = require('../middleware/validation');

router.use(requireAuth);
router.get('/',       ctrl.getDepts);
router.post('/',      departmentRules, validate, ctrl.createDept);
router.put('/:id',    idParamRule, departmentRules, validate, ctrl.updateDept);
router.delete('/:id', idParamRule, validate, ctrl.deleteDept);

module.exports = router;
