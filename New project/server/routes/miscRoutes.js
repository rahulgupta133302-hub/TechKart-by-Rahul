const router = require('express').Router();
const { body } = require('express-validator');
const upload = require('../middleware/upload');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const misc = require('../controllers/miscController');

router.get('/delivery-estimate', misc.deliveryEstimate);
router.post('/newsletter', [
  body('email').isEmail().withMessage('Valid email is required')
], validate, misc.subscribeNewsletter);
router.post('/uploads', protect, authorize('admin'), upload.array('images', 6), misc.uploadImages);

module.exports = router;
