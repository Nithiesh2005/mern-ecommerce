const express = require('express');
const router = express.Router();
const {
  createPaymentIntent,
  confirmPayment,
  handleWebhook,
} = require('../controllers/paymentController');
const { authMiddleware } = require('../middleware/auth');

router.post('/create-intent', authMiddleware, createPaymentIntent);
router.post('/confirm', authMiddleware, confirmPayment);
router.post('/webhook', handleWebhook);

module.exports = router;
