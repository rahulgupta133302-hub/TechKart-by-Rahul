const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');

exports.analytics = async (req, res, next) => {
  try {
    const [users, products, orders, revenueData, lowStock] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Order.aggregate([{ $group: { _id: null, revenue: { $sum: '$total' } } }]),
      Product.find({ stock: { $lte: 5 } }).select('name stock brand').limit(8)
    ]);

    const salesByStatus = await Order.aggregate([
      { $group: { _id: '$orderStatus', count: { $sum: 1 }, revenue: { $sum: '$total' } } }
    ]);

    res.json({
      users,
      products,
      orders,
      revenue: revenueData[0]?.revenue || 0,
      lowStock,
      salesByStatus
    });
  } catch (error) {
    next(error);
  }
};

exports.listUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort('-createdAt');
    res.json({ users });
  } catch (error) {
    next(error);
  }
};

exports.updateUserRole = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user });
  } catch (error) {
    next(error);
  }
};
