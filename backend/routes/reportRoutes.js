const router = require('express').Router();
const ctrl   = require('../controllers/reportController');
const { requireAuth } = require('../middleware/authMiddleware');

router.get('/on-leave', requireAuth, ctrl.onLeaveReport);

module.exports = router;
