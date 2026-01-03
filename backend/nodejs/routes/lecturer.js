const express = require('express');
const router = express.Router();
const multer = require('multer');
const { 
    uploadHandout, 
    getHandouts, 
    getSales, 
    getStats,
    getRecentSales 
} = require('../controllers/lecturerController');
const { authenticate, requireLecturer } = require('../middleware/auth');

const upload = multer({ 
    dest: '../../uploads/',
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

router.post('/upload', authenticate, requireLecturer, upload.single('file'), uploadHandout);
router.get('/handouts', authenticate, requireLecturer, getHandouts);
router.get('/sales', authenticate, requireLecturer, getSales);
router.get('/stats', authenticate, requireLecturer, getStats);
router.get('/recent-sales', authenticate, requireLecturer, getRecentSales);

module.exports = router;

