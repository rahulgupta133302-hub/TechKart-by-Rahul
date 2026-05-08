const Wishlist = require('../models/Wishlist');

async function getOrCreateWishlist(userId) {
  let wishlist = await Wishlist.findOne({ user: userId });
  if (!wishlist) wishlist = await Wishlist.create({ user: userId, products: [] });
  return wishlist.populate('products');
}

exports.getWishlist = async (req, res, next) => {
  try {
    const wishlist = await getOrCreateWishlist(req.user._id);
    res.json({ wishlist });
  } catch (error) {
    next(error);
  }
};

exports.toggleWishlist = async (req, res, next) => {
  try {
    const wishlist = await getOrCreateWishlist(req.user._id);
    const productId = req.params.productId;
    const exists = wishlist.products.some((product) => String(product._id || product) === productId);
    wishlist.products = exists
      ? wishlist.products.filter((product) => String(product._id || product) !== productId)
      : [...wishlist.products.map((product) => product._id || product), productId];
    await wishlist.save();
    await wishlist.populate('products');
    res.json({ wishlist, added: !exists });
  } catch (error) {
    next(error);
  }
};
