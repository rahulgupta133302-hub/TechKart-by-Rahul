const router = require('express').Router();

router.use('/auth', require('./authRoutes'));
router.use('/products', require('./productRoutes'));
router.use('/categories', require('./categoryRoutes'));
router.use('/cart', require('./cartRoutes'));
router.use('/wishlist', require('./wishlistRoutes'));
router.use('/orders', require('./orderRoutes'));
router.use('/payments', require('./paymentRoutes'));
router.use('/admin', require('./adminRoutes'));
router.use('/misc', require('./miscRoutes'));

router.get('/health', (req, res) => {
  res.json({ status: 'ok', app: 'TechKart', timestamp: new Date().toISOString() });
});

module.exports = router;
