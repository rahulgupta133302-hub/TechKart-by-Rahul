const Product = require('../models/Product');

function buildProductQuery(query) {
  const filters = {};

  if (query.category) filters.category = query.category;
  if (query.brand) filters.brand = { $in: String(query.brand).split(',') };
  if (query.featured) filters.isFeatured = query.featured === 'true';
  if (query.trending) filters.isTrending = query.trending === 'true';
  if (query.flashSale) filters.isFlashSale = query.flashSale === 'true';
  if (query.min || query.max) {
    filters.price = {};
    if (query.min) filters.price.$gte = Number(query.min);
    if (query.max) filters.price.$lte = Number(query.max);
  }
  if (query.q) filters.$text = { $search: query.q };

  return filters;
}

exports.listProducts = async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Number(req.query.limit) || 12, 48);
    const sortMap = {
      newest: '-createdAt',
      price_low: 'price',
      price_high: '-price',
      rating: '-ratingAverage',
      discount: '-discountPercent'
    };
    const sort = sortMap[req.query.sort] || '-isFeatured -createdAt';
    const filters = buildProductQuery(req.query);

    const [products, total] = await Promise.all([
      Product.find(filters).populate('category', 'name slug').sort(sort).skip((page - 1) * limit).limit(limit),
      Product.countDocuments(filters)
    ]);

    res.json({ products, page, pages: Math.ceil(total / limit), total });
  } catch (error) {
    next(error);
  }
};

exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).populate('category', 'name slug');
    if (!product) return res.status(404).json({ message: 'Product not found' });

    if (req.user) {
      req.user.recentlyViewed = [product._id, ...req.user.recentlyViewed.filter((id) => String(id) !== String(product._id))].slice(0, 12);
      await req.user.save();
    }

    res.json({ product });
  } catch (error) {
    next(error);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ product });
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ product });
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (error) {
    next(error);
  }
};

exports.searchSuggestions = async (req, res, next) => {
  try {
    const q = req.query.q || '';
    if (q.trim().length < 2) return res.json({ suggestions: [] });
    const products = await Product.find({ name: new RegExp(q, 'i') }).select('name slug brand price images').limit(8);
    res.json({ suggestions: products });
  } catch (error) {
    next(error);
  }
};
