require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');

const image = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

const categoryData = [
  { name: 'Mobiles', slug: 'mobiles', icon: 'phone', description: 'Flagship and value smartphones', isFeatured: true },
  { name: 'Laptops', slug: 'laptops', icon: 'laptop', description: 'Work, creator, and gaming machines', isFeatured: true },
  { name: 'Smartwatches', slug: 'smartwatches', icon: 'watch', description: 'Wearables with health tracking', isFeatured: true },
  { name: 'Accessories', slug: 'accessories', icon: 'headphones', description: 'Audio, chargers, cases, hubs', isFeatured: true },
  { name: 'Gaming', slug: 'gaming', icon: 'gamepad', description: 'Consoles, controllers, and gear', isFeatured: true },
  { name: 'Smart Home', slug: 'smart-home', icon: 'home', description: 'Connected devices and security', isFeatured: true }
];

async function run() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required to seed the database');
  await mongoose.connect(process.env.MONGO_URI);

  await Promise.all([
    User.deleteMany(),
    Category.deleteMany(),
    Product.deleteMany(),
    Coupon.deleteMany()
  ]);

  const categories = await Category.insertMany(categoryData);
  const categoryMap = Object.fromEntries(categories.map((category) => [category.slug, category._id]));

  await User.create([
    { name: 'Admin User', email: 'admin@techkart.local', password: 'admin123', role: 'admin' },
    { name: 'Demo User', email: 'user@techkart.local', password: 'user123', role: 'user' }
  ]);

  await Product.insertMany([
    {
      name: 'iPhone 16 Pro 256GB Titanium',
      slug: 'iphone-16-pro',
      brand: 'Apple',
      category: categoryMap.mobiles,
      description: 'A premium flagship with pro cameras, elite performance, and a refined titanium finish.',
      highlights: ['A18 Pro performance', 'Pro camera system', 'Titanium build'],
      images: [image('photo-1695048133142-1a20484d2569'), image('photo-1605236453806-6ff36851218e')],
      price: 129900,
      mrp: 139900,
      discountPercent: 7,
      stock: 14,
      sku: 'TK-MOB-IPH16P',
      ratingAverage: 4.8,
      ratingCount: 2812,
      tags: ['phone', 'ios', 'flagship'],
      isFeatured: true,
      isTrending: true,
      isFlashSale: true
    },
    {
      name: 'Samsung Galaxy S25 Ultra 512GB',
      slug: 'galaxy-s25-ultra',
      brand: 'Samsung',
      category: categoryMap.mobiles,
      description: 'An Android powerhouse with camera controls, productivity features, and long battery life.',
      highlights: ['AI camera tools', 'S Pen precision', 'AMOLED display'],
      images: [image('photo-1610945265064-0e34e5519bbf'), image('photo-1610792516307-ea5acd9c3b00')],
      price: 124999,
      mrp: 139999,
      discountPercent: 11,
      stock: 9,
      sku: 'TK-MOB-S25U',
      ratingAverage: 4.7,
      ratingCount: 1944,
      tags: ['phone', 'android', 'samsung'],
      isFeatured: true,
      isTrending: true
    },
    {
      name: 'MacBook Pro 14-inch M4 Pro',
      slug: 'macbook-pro-m4',
      brand: 'Apple',
      category: categoryMap.laptops,
      description: 'A compact professional laptop for developers, editors, creators, and power users.',
      highlights: ['M4 Pro chip', 'Liquid Retina XDR', 'All-day battery'],
      images: [image('photo-1517336714731-489689fd1ca8'), image('photo-1541807084-5c52b6b3adef')],
      price: 199900,
      mrp: 219900,
      discountPercent: 9,
      stock: 6,
      sku: 'TK-LAP-MBP14',
      ratingAverage: 4.9,
      ratingCount: 1240,
      tags: ['laptop', 'mac', 'creator'],
      isFeatured: true,
      isTrending: true
    },
    {
      name: 'ASUS ROG Strix G16 RTX Gaming Laptop',
      slug: 'rog-strix-g16',
      brand: 'ASUS',
      category: categoryMap.laptops,
      description: 'High-refresh gaming laptop designed for competitive play and demanding creative workloads.',
      highlights: ['RTX graphics', '165Hz display', 'Advanced cooling'],
      images: [image('photo-1603302576837-37561b2e2302'), image('photo-1593642702909-dec73df255d7')],
      price: 154990,
      mrp: 179990,
      discountPercent: 14,
      stock: 4,
      sku: 'TK-LAP-ROGG16',
      ratingAverage: 4.6,
      ratingCount: 910,
      tags: ['laptop', 'gaming', 'rtx'],
      isFlashSale: true
    },
    {
      name: 'Apple Watch Ultra 2 GPS + Cellular',
      slug: 'apple-watch-ultra',
      brand: 'Apple',
      category: categoryMap.smartwatches,
      description: 'A durable smartwatch for training, travel, health insights, and everyday productivity.',
      highlights: ['Rugged titanium case', 'Fitness modes', 'Long battery'],
      images: [image('photo-1551816230-ef5deaed4a26'), image('photo-1523275335684-37898b6baf30')],
      price: 89900,
      mrp: 94900,
      discountPercent: 5,
      stock: 17,
      sku: 'TK-WAT-AWU2',
      ratingAverage: 4.8,
      ratingCount: 842,
      tags: ['watch', 'wearable', 'apple'],
      isFeatured: true
    },
    {
      name: 'Sony WH-1000XM5 Noise Cancelling Headphones',
      slug: 'sony-wh1000xm5',
      brand: 'Sony',
      category: categoryMap.accessories,
      description: 'Premium over-ear headphones with comfort, voice pickup, and adaptive noise cancelling.',
      highlights: ['ANC', '30-hour battery', 'Multipoint pairing'],
      images: [image('photo-1618366712010-f4ae9c647dcb'), image('photo-1546435770-a3e426bf472b')],
      price: 29990,
      mrp: 34990,
      discountPercent: 14,
      stock: 32,
      sku: 'TK-ACC-XM5',
      ratingAverage: 4.7,
      ratingCount: 2100,
      tags: ['headphones', 'audio', 'anc'],
      isTrending: true
    },
    {
      name: 'Sony PlayStation 5 Slim Disc Edition',
      slug: 'ps5-slim',
      brand: 'Sony',
      category: categoryMap.gaming,
      description: 'A next-generation console with immersive controller feedback and a strong games library.',
      highlights: ['4K gaming', 'DualSense controller', 'Fast SSD'],
      images: [image('photo-1606813907291-d86efa9b94db'), image('photo-1607853202273-797f1c22a38e')],
      price: 54990,
      mrp: 59990,
      discountPercent: 8,
      stock: 11,
      sku: 'TK-GAM-PS5S',
      ratingAverage: 4.8,
      ratingCount: 3500,
      tags: ['console', 'gaming', 'playstation'],
      isFeatured: true,
      isFlashSale: true
    }
  ]);

  await Coupon.insertMany([
    { code: 'TECH10', type: 'percent', value: 10, minOrderValue: 999, isActive: true },
    { code: 'FAST500', type: 'flat', value: 500, minOrderValue: 49999, isActive: true }
  ]);

  console.log('TechKart seed complete');
  await mongoose.disconnect();
}

run().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
