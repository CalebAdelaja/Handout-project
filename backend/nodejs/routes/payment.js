const express = require('express');
const router = express.Router();
const { processPayment } = require('../controllers/paymentController');
const { authenticate, requireStudent } = require('../middleware/auth');

router.post('/process', authenticate, requireStudent, processPayment);

module.exports = router;

