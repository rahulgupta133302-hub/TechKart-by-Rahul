const router = require('express').Router();
const admin = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));
router.get('/analytics', admin.analytics);
router.get('/users', admin.listUsers);
router.patch('/users/:id/role', admin.updateUserRole);

module.exports = router;
