const { getSupabaseClient } = require('../config/database');

const listHandouts = async (req, res) => {
    try {
        const supabase = getSupabaseClient();
        
        const { data: handouts, error } = await supabase
            .from('handouts')
            .select(`
                *,
                lecturers:lecturer_id (
                    full_name,
                    lecturer_id,
                    department
                )
            `)
            .eq('approved', true);

        if (error) {
            throw error;
        }

        const formattedHandouts = handouts.map(handout => ({
            id: handout.id,
            title: handout.title,
            courseCode: handout.course_code,
            lecturerName: handout.lecturers?.full_name || 'Unknown',
            lecturerId: handout.lecturer_id,
            price: parseFloat(handout.price),
            deadline: handout.deadline,
            description: handout.description,
            fileType: handout.file_type,
            fileSize: handout.file_size,
            createdAt: handout.created_at
        }));

        res.json({ success: true, data: formattedHandouts });
    } catch (error) {
        console.error('List handouts error:', error);
        res.status(500).json({ success: false, message: 'Failed to load handouts' });
    }
};

const getHandout = async (req, res) => {
    try {
        const { id } = req.query;

        if (!id) {
            return res.status(400).json({ success: false, message: 'Handout ID is required' });
        }

        const supabase = getSupabaseClient();
        
        const { data: handout, error } = await supabase
            .from('handouts')
            .select(`
                *,
                lecturers:lecturer_id (
                    full_name,
                    lecturer_id,
                    department
                )
            `)
            .eq('id', id)
            .single();

        if (error || !handout) {
            return res.status(404).json({ success: false, message: 'Handout not found' });
        }

        res.json({
            success: true,
            data: {
                id: handout.id,
                title: handout.title,
                courseCode: handout.course_code,
                lecturerName: handout.lecturers?.full_name || 'Unknown',
                lecturerId: handout.lecturer_id,
                department: handout.lecturers?.department || '',
                price: parseFloat(handout.price),
                deadline: handout.deadline,
                description: handout.description,
                fileType: handout.file_type,
                fileSize: handout.file_size,
                fileUrl: handout.file_url,
                createdAt: handout.created_at
            }
        });
    } catch (error) {
        console.error('Get handout error:', error);
        res.status(500).json({ success: false, message: 'Failed to load handout' });
    }
};

const downloadHandout = async (req, res) => {
    try {
        const { id } = req.query;
        const userId = req.user.id;

        if (!id) {
            return res.status(400).json({ success: false, message: 'Handout ID is required' });
        }

        const supabase = getSupabaseClient();

        // Verify purchase
        const { data: purchase } = await supabase
            .from('purchases')
            .select('id')
            .eq('handout_id', id)
            .eq('student_id', userId)
            .single();

        if (!purchase) {
            return res.status(403).json({ success: false, message: 'You must purchase this handout before downloading' });
        }

        // Get handout file URL
        const { data: handout } = await supabase
            .from('handouts')
            .select('file_url, title, file_type')
            .eq('id', id)
            .single();

        if (!handout) {
            return res.status(404).json({ success: false, message: 'Handout not found' });
        }

        res.json({
            success: true,
            data: {
                downloadUrl: handout.file_url,
                fileName: `${handout.title}.${handout.file_type}`
            }
        });
    } catch (error) {
        console.error('Download handout error:', error);
        res.status(500).json({ success: false, message: 'Failed to process download' });
    }
};

module.exports = {
    listHandouts,
    getHandout,
    downloadHandout
};

