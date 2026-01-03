const { getSupabaseClient } = require('../config/database');
const path = require('path');
const fs = require('fs');

const uploadHandout = async (req, res) => {
    try {
        const userId = req.user.id;
        const { title, courseCode, department, description, price, deadline } = req.body;
        const file = req.file;

        if (!title || !price || !file) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }

        // Validate file type
        const allowedTypes = ['pdf', 'doc', 'docx'];
        const fileExt = path.extname(file.originalname).slice(1).toLowerCase();
        if (!allowedTypes.includes(fileExt)) {
            fs.unlinkSync(file.path);
            return res.status(400).json({ success: false, message: 'Invalid file type' });
        }

        // Generate unique filename
        const filename = `${Date.now()}_${file.originalname}`;
        const filepath = path.join(__dirname, '../../uploads', filename);
        
        // Move file to uploads directory
        fs.renameSync(file.path, filepath);

        // Get file URL
        const fileUrl = `/uploads/${filename}`;

        const supabase = getSupabaseClient();

        // Save handout to database
        const { data: handout, error } = await supabase
            .from('handouts')
            .insert([{
                title,
                course_code: courseCode || '',
                department: department || '',
                description: description || '',
                price: parseFloat(price),
                deadline: deadline || null,
                lecturer_id: userId,
                file_url: fileUrl,
                file_type: fileExt,
                file_size: file.size,
                approved: true,
                created_at: new Date().toISOString()
            }])
            .select()
            .single();

        if (error) {
            fs.unlinkSync(filepath);
            throw error;
        }

        res.json({
            success: true,
            data: { handoutId: handout.id },
            message: 'Handout uploaded successfully'
        });
    } catch (error) {
        console.error('Upload handout error:', error);
        res.status(500).json({ success: false, message: 'Failed to upload handout' });
    }
};

const getHandouts = async (req, res) => {
    try {
        const userId = req.user.id;
        const supabase = getSupabaseClient();

        const { data: handouts, error } = await supabase
            .from('handouts')
            .select(`
                *,
                purchases:handout_id (
                    id,
                    amount
                )
            `)
            .eq('lecturer_id', userId);

        if (error) {
            throw error;
        }

        const formattedHandouts = handouts.map(handout => {
            const salesCount = handout.purchases?.length || 0;
            const totalRevenue = handout.purchases?.reduce((sum, p) => sum + parseFloat(p.amount), 0) || 0;

            return {
                id: handout.id,
                title: handout.title,
                courseCode: handout.course_code,
                department: handout.department,
                price: parseFloat(handout.price),
                deadline: handout.deadline,
                salesCount,
                totalRevenue,
                createdAt: handout.created_at
            };
        });

        res.json({ success: true, data: formattedHandouts });
    } catch (error) {
        console.error('Get handouts error:', error);
        res.status(500).json({ success: false, message: 'Failed to load handouts' });
    }
};

const getSales = async (req, res) => {
    try {
        const userId = req.user.id;
        const { handoutId } = req.query;
        const supabase = getSupabaseClient();

        let query = supabase
            .from('purchases')
            .select(`
                *,
                handouts:handout_id (
                    title
                ),
                students:student_id (
                    full_name,
                    matric_number
                )
            `)
            .eq('lecturer_id', userId);

        if (handoutId) {
            query = query.eq('handout_id', handoutId);
        }

        const { data: purchases, error } = await query;

        if (error) {
            throw error;
        }

        const totalSales = purchases.reduce((sum, p) => sum + parseFloat(p.amount), 0);
        const totalPurchases = purchases.length;
        const uniqueStudents = new Set(purchases.map(p => p.student_id)).size;

        const purchaseList = purchases.map(purchase => ({
            id: purchase.id,
            handoutTitle: purchase.handouts?.title || 'Unknown',
            studentName: purchase.students?.full_name || 'Unknown',
            studentMatric: purchase.students?.matric_number || 'N/A',
            amount: parseFloat(purchase.amount),
            purchaseDate: purchase.created_at
        }));

        res.json({
            success: true,
            data: {
                totalSales,
                totalPurchases,
                uniqueStudents,
                purchases: purchaseList
            }
        });
    } catch (error) {
        console.error('Get sales error:', error);
        res.status(500).json({ success: false, message: 'Failed to load sales data' });
    }
};

const getStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const supabase = getSupabaseClient();

        // Get handouts count
        const { count: totalHandouts } = await supabase
            .from('handouts')
            .select('*', { count: 'exact', head: true })
            .eq('lecturer_id', userId);

        // Get sales data
        const { data: purchases } = await supabase
            .from('purchases')
            .select('amount, student_id')
            .eq('lecturer_id', userId);

        const totalSales = purchases?.reduce((sum, p) => sum + parseFloat(p.amount), 0) || 0;
        const totalStudents = new Set(purchases?.map(p => p.student_id) || []).size;

        res.json({
            success: true,
            data: {
                totalHandouts: totalHandouts || 0,
                totalSales,
                totalStudents
            }
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({ success: false, message: 'Failed to load stats' });
    }
};

const getRecentSales = async (req, res) => {
    try {
        const userId = req.user.id;
        const supabase = getSupabaseClient();

        const { data: purchases, error } = await supabase
            .from('purchases')
            .select(`
                *,
                handouts:handout_id (
                    title,
                    course_code
                ),
                students:student_id (
                    full_name,
                    matric_number
                )
            `)
            .eq('lecturer_id', userId)
            .order('created_at', { ascending: false })
            .limit(10);

        if (error) {
            throw error;
        }

        const sales = purchases.map(purchase => ({
            handoutTitle: purchase.handouts?.title || 'Unknown',
            courseCode: purchase.handouts?.course_code || '',
            studentName: purchase.students?.full_name || 'Unknown',
            studentMatric: purchase.students?.matric_number || 'N/A',
            amount: parseFloat(purchase.amount),
            purchaseDate: purchase.created_at
        }));

        res.json({ success: true, data: sales });
    } catch (error) {
        console.error('Get recent sales error:', error);
        res.status(500).json({ success: false, message: 'Failed to load recent sales' });
    }
};

module.exports = {
    uploadHandout,
    getHandouts,
    getSales,
    getStats,
    getRecentSales
};

