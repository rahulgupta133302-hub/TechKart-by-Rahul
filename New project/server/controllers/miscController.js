const Newsletter = require('../models/Newsletter');

exports.uploadImages = (req, res) => {
  const files = (req.files || [req.file]).filter(Boolean).map((file) => `/uploads/${file.filename}`);
  res.status(201).json({ files });
};

exports.deliveryEstimate = (req, res) => {
  const pincode = String(req.query.pincode || '');
  const available = /^[1-9][0-9]{5}$/.test(pincode);
  const minutes = available ? 35 + (Number(pincode.slice(-1)) % 4) * 10 : null;
  res.json({ available, estimate: available ? `${minutes}-${minutes + 10} mins` : 'Unavailable' });
};

exports.subscribeNewsletter = async (req, res, next) => {
  try {
    const item = await Newsletter.findOneAndUpdate(
      { email: req.body.email },
      { email: req.body.email, source: req.body.source || 'website' },
      { upsert: true, new: true }
    );
    res.status(201).json({ message: 'Subscribed', subscription: item });
  } catch (error) {
    next(error);
  }
};
