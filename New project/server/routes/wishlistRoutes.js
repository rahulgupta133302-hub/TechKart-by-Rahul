const router = require('express').Router();
const wishlist = require('../controllers/wishlistController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', wishlist.getWishlist);
router.post('/:productId', wishlist.toggleWishlist);

module.exports = router;
