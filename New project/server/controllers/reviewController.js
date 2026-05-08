const Product = require('../models/Product');
const Review = require('../models/Review');

async function refreshProductRating(productId) {
  const stats = await Review.aggregate([
    { $match: { product: productId } },
    { $group: { _id: '$product', avg: { $avg: '$rating' }, count: { $sum: 1 } } }
  ]);

  await Product.findByIdAndUpdate(productId, {
    ratingAverage: stats[0] ? Number(stats[0].avg.toFixed(1)) : 0,
    ratingCount: stats[0] ? stats[0].count : 0
  });
}

exports.listReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId }).populate('user', 'name avatar').sort('-createdAt');
    res.json({ reviews });
  } catch (error) {
    next(error);
  }
};

exports.upsertReview = async (req, res, next) => {
  try {
    const review = await Review.findOneAndUpdate(
      { product: req.params.productId, user: req.user._id },
      { ...req.body, product: req.params.productId, user: req.user._id },
      { new: true, upsert: true, runValidators: true }
    );
    await refreshProductRating(review.product);
    res.status(201).json({ review });
  } catch (error) {
    next(error);
  }
};
