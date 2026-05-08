const router = require('express').Router();
const { body } = require('express-validator');
const categories = require('../controllers/categoryController');
const { protect, authorize } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

router.get('/', categories.listCategories);
router.post('/', protect, authorize('admin'), [
  body('name').notEmpty().withMessage('Category name is required'),
  body('slug').notEmpty().withMessage('Slug is required')
], validate, categories.createCategory);
router.patch('/:id', protect, authorize('admin'), categories.updateCategory);
router.delete('/:id', protect, authorize('admin'), categories.deleteCategory);

module.exports = router;
