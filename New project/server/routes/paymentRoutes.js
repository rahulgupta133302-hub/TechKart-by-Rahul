const router = require('express').Router();
const payments = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/razorpay/order', payments.createRazorpayOrder);
router.post('/stripe/intent', payments.createStripeIntent);
router.post('/cod', (req, res) => {
  res.json({ method: 'cod', status: 'ready', message: 'Cash on Delivery will be captured when the order is placed.' });
});

module.exports = router;
