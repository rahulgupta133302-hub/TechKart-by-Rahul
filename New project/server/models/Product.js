const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  brand: { type: String, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  description: { type: String, required: true },
  highlights: [String],
  specs: {
    processor: String,
    memory: String,
    storage: String,
    display: String,
    battery: String,
    warranty: String
  },
  images: [String],
  price: { type: Number, required: true },
  mrp: { type: Number, required: true },
  discountPercent: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  sku: { type: String, unique: true, sparse: true },
  ratingAverage: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  tags: [String],
  isFeatured: { type: Boolean, default: false },
  isTrending: { type: Boolean, default: false },
  isFlashSale: { type: Boolean, default: false },
  deliveryMinutes: { type: Number, default: 45 }
}, { timestamps: true });

productSchema.index({ name: 'text', brand: 'text', tags: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
