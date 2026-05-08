const router = require('express').Router();
const { body } = require('express-validator');
const products = require('../controllers/productController');
const reviews = require('../controllers/reviewController');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

router.get('/', products.listProducts);
router.get('/suggestions', products.searchSuggestions);
router.get('/:slug', products.getProduct);

router.post('/', protect, authorize('admin'), [
  body('name').notEmpty().withMessage('Product name is required'),
  body('slug').notEmpty().withMessage('Slug is required'),
  body('brand').notEmpty().withMessage('Brand is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('price').isNumeric().withMessage('Price must be numeric'),
  body('mrp').isNumeric().withMessage('MRP must be numeric')
], validate, products.createProduct);

router.patch('/:id', protect, authorize('admin'), products.updateProduct);
router.delete('/:id', protect, authorize('admin'), products.deleteProduct);

router.get('/:productId/reviews', reviews.listReviews);
router.post('/:productId/reviews', protect, [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be from 1 to 5')
], validate, reviews.upsertReview);

module.exports = router;
