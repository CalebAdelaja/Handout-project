const express = require('express');
const router = express.Router();
const { listHandouts, getHandout, downloadHandout } = require('../controllers/handoutController');
const { authenticate } = require('../middleware/auth');

router.get('/list', listHandouts);
router.get('/get', getHandout);
router.get('/download', authenticate, downloadHandout);

module.exports = router;

