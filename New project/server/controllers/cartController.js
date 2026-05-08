const Cart = require('../models/Cart');

async function getOrCreateCart(userId) {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) cart = await Cart.create({ user: userId, items: [] });
  return cart.populate('items.product coupon');
}

exports.getCart = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    res.json({ cart });
  } catch (error) {
    next(error);
  }
};

exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1, selectedColor } = req.body;
    const cart = await Cart.findOneAndUpdate(
      { user: req.user._id },
      { $setOnInsert: { user: req.user._id } },
      { new: true, upsert: true }
    );
    const item = cart.items.find((entry) => String(entry.product) === String(productId));

    if (item) item.quantity += Number(quantity);
    else cart.items.push({ product: productId, quantity, selectedColor });

    await cart.save();
    await cart.populate('items.product coupon');
    res.json({ cart });
  } catch (error) {
    next(error);
  }
};

exports.updateCartItem = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    const item = cart.items.id(req.params.itemId);
    if (!item) return res.status(404).json({ message: 'Cart item not found' });
    item.quantity = Math.max(Number(req.body.quantity), 1);
    await cart.save();
    await cart.populate('items.product coupon');
    res.json({ cart });
  } catch (error) {
    next(error);
  }
};

exports.removeCartItem = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    cart.items = cart.items.filter((item) => String(item._id) !== req.params.itemId);
    await cart.save();
    await cart.populate('items.product coupon');
    res.json({ cart });
  } catch (error) {
    next(error);
  }
};

exports.clearCart = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    cart.items = [];
    cart.coupon = undefined;
    await cart.save();
    res.json({ cart });
  } catch (error) {
    next(error);
  }
};
