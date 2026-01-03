const express = require('express');
const router = express.Router();
const { 
    getUsers, 
    approveUser, 
    rejectUser, 
    deleteUser,
    getPendingApprovals,
    getStats,
    getActivity
} = require('../controllers/adminController');
const { authenticate, requireAdmin } = require('../middleware/auth');

router.get('/users', authenticate, requireAdmin, getUsers);
router.post('/approve', authenticate, requireAdmin, approveUser);
router.post('/reject', authenticate, requireAdmin, rejectUser);
router.post('/delete-user', authenticate, requireAdmin, deleteUser);
router.get('/pending-approvals', authenticate, requireAdmin, getPendingApprovals);
router.get('/stats', authenticate, requireAdmin, getStats);
router.get('/activity', authenticate, requireAdmin, getActivity);

module.exports = router;

