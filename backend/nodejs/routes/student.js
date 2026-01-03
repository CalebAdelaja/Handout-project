const express = require('express');
const router = express.Router();
const { getPurchases } = require('../controllers/studentController');
const { authenticate } = require('../middleware/auth');

router.get('/purchases', authenticate, getPurchases);

module.exports = router;

