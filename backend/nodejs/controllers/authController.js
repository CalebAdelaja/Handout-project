const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getSupabaseClient, getFirebaseAdmin } = require('../config/database');

const login = async (req, res) => {
    try {
        const { email, password, userType } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password are required' });
        }

        const supabase = getSupabaseClient();
        
        // Get user from database
        const { data: users, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .eq('user_type', userType)
            .single();

        if (error || !users) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, users.password_hash);
        if (!isValidPassword) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Check if approved
        if (!users.approved) {
            return res.status(403).json({ success: false, message: 'Account pending approval' });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: users.id, userType: users.user_type },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '7d' }
        );

        res.json({
            success: true,
            data: {
                userId: users.id,
                token: token,
                userType: users.user_type,
                email: users.email,
                fullName: users.full_name
            },
            message: 'Login successful'
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const register = async (req, res) => {
    try {
        const { fullName, email, password, userType, matricNumber, lecturerId, department } = req.body;

        if (!fullName || !email || !password || !userType) {
            return res.status(400).json({ success: false, message: 'All required fields must be provided' });
        }

        if (password.length < 6) {
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
        }

        const supabase = getSupabaseClient();

        // Check if user already exists
        const { data: existingUser } = await supabase
            .from('users')
            .select('id')
            .eq('email', email)
            .single();

        if (existingUser) {
            return res.status(400).json({ success: false, message: 'Email already registered' });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Prepare user data
        const userData = {
            full_name: fullName,
            email: email,
            password_hash: passwordHash,
            user_type: userType,
            approved: false, // Requires admin approval
            created_at: new Date().toISOString()
        };

        if (userType === 'student' && matricNumber) {
            userData.matric_number = matricNumber;
        }
        if (userType === 'lecturer' && lecturerId) {
            userData.lecturer_id = lecturerId;
        }
        if (department) {
            userData.department = department;
        }

        // Insert user
        const { data: newUser, error } = await supabase
            .from('users')
            .insert([userData])
            .select()
            .single();

        if (error) {
            console.error('Registration error:', error);
            return res.status(500).json({ success: false, message: 'Registration failed' });
        }

        res.json({
            success: true,
            data: { userId: newUser.id },
            message: 'Registration successful. Please wait for admin approval.'
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

module.exports = {
    login,
    register
};

