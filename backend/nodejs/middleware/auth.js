const jwt = require('jsonwebtoken');
const { getSupabaseClient } = require('../config/database');

// Authenticate user
const authenticate = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '') || 
                     req.query.token || 
                     req.body.token;

        if (!token) {
            return res.status(401).json({ success: false, message: 'Authentication required' });
        }

        // Verify token (in production, verify with Firebase)
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        
        // Get user from database
        const supabase = getSupabaseClient();
        const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', decoded.userId)
            .single();

        if (error || !user) {
            return res.status(401).json({ success: false, message: 'Invalid token' });
        }

        if (!user.approved) {
            return res.status(403).json({ success: false, message: 'Account pending approval' });
        }

        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

// Require student role
const requireStudent = (req, res, next) => {
    if (req.user.user_type !== 'student') {
        return res.status(403).json({ success: false, message: 'Student access required' });
    }
    next();
};

// Require lecturer role
const requireLecturer = (req, res, next) => {
    if (req.user.user_type !== 'lecturer') {
        return res.status(403).json({ success: false, message: 'Lecturer access required' });
    }
    next();
};

// Require admin role
const requireAdmin = (req, res, next) => {
    if (req.user.user_type !== 'admin') {
        return res.status(403).json({ success: false, message: 'Admin access required' });
    }
    next();
};

module.exports = {
    authenticate,
    requireStudent,
    requireLecturer,
    requireAdmin
};

