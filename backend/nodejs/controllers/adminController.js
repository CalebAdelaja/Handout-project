const { getSupabaseClient } = require('../config/database');

const getUsers = async (req, res) => {
    try {
        const supabase = getSupabaseClient();

        const { data: users, error } = await supabase
            .from('users')
            .select('id, full_name, email, user_type, matric_number, lecturer_id, approved, created_at');

        if (error) {
            throw error;
        }

        const formattedUsers = users.map(user => ({
            id: user.id,
            fullName: user.full_name,
            email: user.email,
            userType: user.user_type,
            matricNumber: user.matric_number || null,
            lecturerId: user.lecturer_id || null,
            approved: user.approved || false,
            createdAt: user.created_at
        }));

        res.json({ success: true, data: formattedUsers });
    } catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({ success: false, message: 'Failed to load users' });
    }
};

const approveUser = async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({ success: false, message: 'User ID is required' });
        }

        const supabase = getSupabaseClient();

        const { error } = await supabase
            .from('users')
            .update({ approved: true })
            .eq('id', userId);

        if (error) {
            throw error;
        }

        res.json({ success: true, message: 'User approved successfully' });
    } catch (error) {
        console.error('Approve user error:', error);
        res.status(500).json({ success: false, message: 'Failed to approve user' });
    }
};

const rejectUser = async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({ success: false, message: 'User ID is required' });
        }

        const supabase = getSupabaseClient();

        const { error } = await supabase
            .from('users')
            .delete()
            .eq('id', userId);

        if (error) {
            throw error;
        }

        res.json({ success: true, message: 'User rejected and removed' });
    } catch (error) {
        console.error('Reject user error:', error);
        res.status(500).json({ success: false, message: 'Failed to reject user' });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({ success: false, message: 'User ID is required' });
        }

        const supabase = getSupabaseClient();

        const { error } = await supabase
            .from('users')
            .delete()
            .eq('id', userId);

        if (error) {
            throw error;
        }

        res.json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({ success: false, message: 'Failed to delete user' });
    }
};

const getPendingApprovals = async (req, res) => {
    try {
        const supabase = getSupabaseClient();

        const { data: users, error } = await supabase
            .from('users')
            .select('id, full_name, email, user_type, matric_number, lecturer_id, department, created_at')
            .eq('approved', false);

        if (error) {
            throw error;
        }

        const formattedUsers = users.map(user => ({
            id: user.id,
            fullName: user.full_name,
            email: user.email,
            userType: user.user_type,
            matricNumber: user.matric_number || null,
            lecturerId: user.lecturer_id || null,
            department: user.department || null,
            createdAt: user.created_at
        }));

        res.json({ success: true, data: formattedUsers });
    } catch (error) {
        console.error('Get pending approvals error:', error);
        res.status(500).json({ success: false, message: 'Failed to load pending approvals' });
    }
};

const getStats = async (req, res) => {
    try {
        const supabase = getSupabaseClient();

        // Get user counts
        const { data: users } = await supabase
            .from('users')
            .select('user_type, approved');

        const totalStudents = users?.filter(u => u.user_type === 'student').length || 0;
        const totalLecturers = users?.filter(u => u.user_type === 'lecturer').length || 0;
        const pendingApprovals = users?.filter(u => !u.approved).length || 0;

        // Get handouts count
        const { count: totalHandouts } = await supabase
            .from('handouts')
            .select('*', { count: 'exact', head: true });

        res.json({
            success: true,
            data: {
                totalStudents,
                totalLecturers,
                pendingApprovals,
                totalHandouts: totalHandouts || 0
            }
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({ success: false, message: 'Failed to load stats' });
    }
};

const getActivity = async (req, res) => {
    try {
        const supabase = getSupabaseClient();
        const activities = [];

        // Recent registrations
        const { data: users } = await supabase
            .from('users')
            .select('full_name, user_type, created_at')
            .order('created_at', { ascending: false })
            .limit(5);

        users?.forEach(user => {
            activities.push({
                type: 'Registration',
                description: `${user.full_name} registered as ${user.user_type}`,
                date: user.created_at
            });
        });

        // Recent purchases
        const { data: purchases } = await supabase
            .from('purchases')
            .select('amount, created_at')
            .order('created_at', { ascending: false })
            .limit(5);

        purchases?.forEach(purchase => {
            activities.push({
                type: 'Purchase',
                description: `New purchase: ₦${parseFloat(purchase.amount).toFixed(2)}`,
                date: purchase.created_at
            });
        });

        // Sort by date
        activities.sort((a, b) => new Date(b.date) - new Date(a.date));

        res.json({ success: true, data: activities.slice(0, 10) });
    } catch (error) {
        console.error('Get activity error:', error);
        res.status(500).json({ success: false, message: 'Failed to load activity' });
    }
};

module.exports = {
    getUsers,
    approveUser,
    rejectUser,
    deleteUser,
    getPendingApprovals,
    getStats,
    getActivity
};

