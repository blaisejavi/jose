const router = require('express').Router();
const ctrl = require('../controllers/authController');
const { loginRules, validate } = require('../middleware/validation');

router.post('/login',  loginRules, validate, ctrl.login);
router.post('/logout', ctrl.logout);
router.get('/me',      ctrl.me);
router.post('/seed-admin', ctrl.seedAdmin); // run once then remove

module.exports = router;
