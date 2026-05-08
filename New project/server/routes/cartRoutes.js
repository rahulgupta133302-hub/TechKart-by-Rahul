const router = require('express').Router();
const cart = require('../controllers/cartController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', cart.getCart);
router.post('/', cart.addToCart);
router.patch('/:itemId', cart.updateCartItem);
router.delete('/:itemId', cart.removeCartItem);
router.delete('/', cart.clearCart);

module.exports = router;
