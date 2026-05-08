const router = require('express').Router();
const orders = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.post('/', orders.createOrder);
router.get('/my', orders.myOrders);
router.get('/', authorize('admin'), orders.listOrders);
router.get('/:id', orders.getOrder);
router.patch('/:id', authorize('admin'), orders.updateOrderStatus);

module.exports = router;
