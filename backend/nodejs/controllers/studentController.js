const { getSupabaseClient } = require('../config/database');

const getPurchases = async (req, res) => {
    try {
        const userId = req.user.id;
        const supabase = getSupabaseClient();

        const { data: purchases, error } = await supabase
            .from('purchases')
            .select(`
                *,
                handouts:handout_id (
                    title,
                    course_code,
                    file_url
                ),
                lecturers:lecturer_id (
                    full_name
                )
            `)
            .eq('student_id', userId);

        if (error) {
            throw error;
        }

        const formattedPurchases = purchases.map(purchase => ({
            id: purchase.id,
            handoutId: purchase.handout_id,
            handoutTitle: purchase.handouts?.title || 'Unknown',
            courseCode: purchase.handouts?.course_code || '',
            lecturerName: purchase.lecturers?.full_name || 'Unknown',
            amount: parseFloat(purchase.amount),
            purchaseDate: purchase.created_at,
            fileUrl: purchase.handouts?.file_url || ''
        }));

        res.json({ success: true, data: formattedPurchases });
    } catch (error) {
        console.error('Get purchases error:', error);
        res.status(500).json({ success: false, message: 'Failed to load purchases' });
    }
};

module.exports = {
    getPurchases
};

