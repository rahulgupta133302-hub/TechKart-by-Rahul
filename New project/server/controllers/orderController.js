const crypto = require('crypto');
const Cart = require('../models/Cart');
const Order = require('../models/Order');
const Coupon = require('../models/Coupon');

function summarize(items) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  return { subtotal, tax: Math.round(subtotal * 0.18), deliveryFee: subtotal > 999 ? 0 : 49 };
}

async function resolveDiscount(code, subtotal) {
  if (!code) return { discount: 0 };
  const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });
  if (!coupon || subtotal < coupon.minOrderValue || (coupon.expiresAt && coupon.expiresAt < new Date())) {
    return { discount: 0, rejectedCoupon: true };
  }
  const discount = coupon.type === 'percent' ? Math.round((subtotal * coupon.value) / 100) : coupon.value;
  return { discount: Math.min(discount, subtotal) };
}

exports.createOrder = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: 'Cart is empty' });

    const { subtotal, tax, deliveryFee } = summarize(cart.items);
    const { discount } = await resolveDiscount(req.body.couponCode, subtotal);
    const total = subtotal + tax + deliveryFee - discount;

    const order = await Order.create({
      user: req.user._id,
      items: cart.items.map((item) => ({
        product: item.product._id,
        name: item.product.name,
        image: item.product.images[0],
        price: item.product.price,
        quantity: item.quantity
      })),
      shippingAddress: req.body.shippingAddress,
      paymentMethod: req.body.paymentMethod || 'cod',
      paymentStatus: req.body.paymentMethod === 'cod' ? 'pending' : 'paid',
      couponCode: req.body.couponCode,
      subtotal,
      discount,
      deliveryFee,
      tax,
      total,
      trackingId: crypto.randomBytes(5).toString('hex').toUpperCase()
    });

    cart.items = [];
    cart.coupon = undefined;
    await cart.save();

    res.status(201).json({ order });
  } catch (error) {
    next(error);
  }
};

exports.myOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort('-createdAt');
    res.json({ orders });
  } catch (error) {
    next(error);
  }
};

exports.getOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ order });
  } catch (error) {
    next(error);
  }
};

exports.listOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort('-createdAt');
    res.json({ orders });
  } catch (error) {
    next(error);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ order });
  } catch (error) {
    next(error);
  }
};
