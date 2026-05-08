# TechKart

TechKart is a production-ready full-stack eCommerce starter for mobiles, laptops, smartwatches, accessories, gaming gadgets, and tech products. The storefront is inspired by Blinkit-style fast shopping with a premium green, black, and white tech UI.

## Stack

- Frontend: HTML5, CSS3, Vanilla JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Auth: JWT and bcrypt password hashing
- Uploads: Multer
- Payments: Razorpay, Stripe, and Cash on Delivery structure

## Pages

Home, product listing, product details, categories, cart, checkout, order success, login, register, user dashboard, wishlist, admin dashboard, add/edit products, orders management, about, contact, FAQ, privacy policy, terms and conditions, and 404.

## Features

- Responsive sticky navbar with global search suggestions
- Dynamic product cards, filters, sorting, wishlist, and cart drawer
- Hero offers, flash sale timer, featured brands, AI chatbot UI, delivery checker
- Product gallery, similar products, reviews UI, checkout flow
- User authentication API with role-based admin access
- Product, category, cart, wishlist, order, review, search, upload, payment, newsletter APIs
- Admin analytics, product inventory, order management, sales chart UI, discounts
- MongoDB schemas with relationships across users, products, categories, carts, wishlist, reviews, and orders

## Folder Structure

```txt
client/
  public/
  src/
    assets/
    components/
    scripts/
    styles/
server/
  config/
  controllers/
  middleware/
  models/
  routes/
  seed/
  uploads/
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

3. Set `MONGO_URI` to your local MongoDB or MongoDB Atlas connection string.

4. Seed demo data:

```bash
npm run seed
```

5. Start the app:

```bash
npm run dev
```

Open `http://localhost:5000`.

Demo accounts after seeding:

- Admin: `admin@techkart.local` / `admin123`
- User: `user@techkart.local` / `user123`

The frontend also includes local fallback data so the UI is explorable before MongoDB is configured.

## Environment Variables

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/techkart
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5000
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
STRIPE_SECRET_KEY=
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
MAIL_FROM=TechKart <orders@techkart.local>
```

## API Overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/suggestions?q=phone`
- `GET /api/products/:slug`
- `POST /api/products` admin
- `PATCH /api/products/:id` admin
- `DELETE /api/products/:id` admin
- `GET /api/categories`
- `POST /api/cart`
- `GET /api/wishlist`
- `POST /api/wishlist/:productId`
- `POST /api/orders`
- `GET /api/orders/my`
- `GET /api/admin/analytics` admin
- `POST /api/payments/razorpay/order`
- `POST /api/payments/stripe/intent`
- `GET /api/misc/delivery-estimate?pincode=560001`
- `POST /api/misc/uploads` admin

## Deployment

Backend on Render or Railway:

1. Create a new Node.js service.
2. Set the root directory to this project.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables from `.env.example`.
6. Use MongoDB Atlas for `MONGO_URI`.

Frontend on Vercel or Netlify:

The frontend is static inside `client/public`, but the current Express app also serves it. You can either deploy the full app as one backend service, or deploy `client/public` separately and set API calls to your backend URL by changing `API_BASE` in `client/src/scripts/app.js`.

MongoDB Atlas:

1. Create a cluster.
2. Add your database user.
3. Allow your deployment IPs or use a controlled `0.0.0.0/0` rule for testing.
4. Use the Atlas connection string as `MONGO_URI`.

## Production Notes

- Replace the demo JWT secret before deployment.
- Add real payment webhook verification before capturing paid orders.
- Move product images to object storage such as S3 or Cloudinary for production scale.
- Add email templates in the notification layer for order placed, shipped, and delivered events.
- Extend legal pages with your actual policies before launch.
