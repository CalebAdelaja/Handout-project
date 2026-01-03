// Payment Gateway Configuration
// Copy this file to payment-config.js and add your credentials

const paymentConfig = {
  // Stripe Configuration
  stripe: {
    publishableKey: "YOUR_STRIPE_PUBLISHABLE_KEY",
    secretKey: "YOUR_STRIPE_SECRET_KEY"
  },
  // PayPal Configuration
  paypal: {
    clientId: "YOUR_PAYPAL_CLIENT_ID",
    clientSecret: "YOUR_PAYPAL_CLIENT_SECRET"
  },
  // Flutterwave Configuration (for African markets)
  flutterwave: {
    publicKey: "YOUR_FLUTTERWAVE_PUBLIC_KEY",
    secretKey: "YOUR_FLUTTERWAVE_SECRET_KEY"
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = paymentConfig;
}

