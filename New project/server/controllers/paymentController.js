const Razorpay = require('razorpay');
const Stripe = require('stripe');

exports.createRazorpayOrder = async (req, res, next) => {
  try {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return res.status(501).json({ message: 'Razorpay keys are not configured' });
    }
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });
    const order = await razorpay.orders.create({
      amount: Math.round(Number(req.body.amount) * 100),
      currency: 'INR',
      receipt: `techkart_${Date.now()}`
    });
    res.json({ order, key: process.env.RAZORPAY_KEY_ID });
  } catch (error) {
    next(error);
  }
};

exports.createStripeIntent = async (req, res, next) => {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(501).json({ message: 'Stripe key is not configured' });
    }
    const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(Number(req.body.amount) * 100),
      currency: 'inr',
      automatic_payment_methods: { enabled: true }
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    next(error);
  }
};
