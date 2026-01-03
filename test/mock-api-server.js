// Mock API Server for Testing Frontend Without Backend
// Run with: node test/mock-api-server.js
// Then access frontend at http://localhost:8080

const express = require('express');
const path = require('path');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Try to use multer if available, otherwise use simple handler
let multer;
try {
    multer = require('multer');
    const upload = multer({ dest: 'test-uploads/' });
    
    // Create upload directory if it doesn't exist
    if (!fs.existsSync('test-uploads')) {
        fs.mkdirSync('test-uploads', { recursive: true });
    }
} catch (e) {
    console.log('⚠️  Multer not installed. File uploads will be simulated.');
    multer = null;
}

// Serve frontend files
app.use(express.static(path.join(__dirname, '..', 'frontend')));
app.use('/backend/uploads', express.static(path.join(__dirname, '..', 'backend', 'uploads')));

// Mock API endpoints
app.post('/backend/php/api/auth/login.php', (req, res) => {
    const { email, password, userType } = req.body;
    
    // Mock successful login
    if (email && password) {
        res.json({
            success: true,
            userId: 'mock-user-123',
            token: 'mock-token-' + Date.now(),
            userType: userType || 'student',
            email: email,
            fullName: 'Test User'
        });
    } else {
        res.json({ success: false, message: 'Invalid credentials' });
    }
});

app.post('/backend/php/api/auth/register.php', (req, res) => {
    res.json({
        success: true,
        userId: 'mock-user-' + Date.now(),
        message: 'Registration successful. Please wait for admin approval.'
    });
});

app.get('/backend/php/api/handouts/list.php', (req, res) => {
    res.json({
        success: true,
        data: [
            {
                id: '1',
                title: 'Introduction to Computer Science',
                courseCode: 'CS101',
                lecturerName: 'Dr. John Doe',
                price: 5000,
                deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                description: 'Basic concepts of computer science',
                fileType: 'pdf',
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                title: 'Database Management Systems',
                courseCode: 'CS201',
                lecturerName: 'Dr. Jane Smith',
                price: 7500,
                deadline: null,
                description: 'Learn about databases',
                fileType: 'pdf',
                createdAt: new Date().toISOString()
            }
        ]
    });
});

app.get('/backend/php/api/handouts/get.php', (req, res) => {
    const { id } = req.query;
    
    res.json({
        success: true,
        data: {
            id: id || '1',
            title: 'Introduction to Computer Science',
            courseCode: 'CS101',
            lecturerName: 'Dr. John Doe',
            lecturerId: 'lect-1',
            department: 'Computer Science',
            price: 5000,
            deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
            description: 'Basic concepts of computer science',
            fileType: 'pdf',
            fileSize: '2.5MB',
            fileUrl: '/mock-file.pdf',
            createdAt: new Date().toISOString()
        }
    });
});

app.get('/backend/php/api/student/purchases.php', (req, res) => {
    res.json({
        success: true,
        data: [
            {
                id: '1',
                handoutId: '1',
                handoutTitle: 'Introduction to Computer Science',
                courseCode: 'CS101',
                lecturerName: 'Dr. John Doe',
                amount: 5000,
                purchaseDate: new Date().toISOString(),
                fileUrl: '/mock-file.pdf'
            }
        ]
    });
});

app.post('/backend/php/api/payment/process.php', (req, res) => {
    res.json({
        success: true,
        purchaseId: 'purchase-' + Date.now(),
        transactionId: 'TXN' + Date.now(),
        message: 'Payment processed successfully'
    });
});

app.get('/backend/php/api/lecturer/handouts.php', (req, res) => {
    res.json({
        success: true,
        data: [
            {
                id: '1',
                title: 'Introduction to Computer Science',
                courseCode: 'CS101',
                department: 'Computer Science',
                price: 5000,
                deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                salesCount: 15,
                totalRevenue: 75000,
                createdAt: new Date().toISOString()
            }
        ]
    });
});

app.get('/backend/php/api/lecturer/stats.php', (req, res) => {
    res.json({
        success: true,
        data: {
            totalHandouts: 5,
            totalSales: 150000,
            totalStudents: 25
        }
    });
});

app.get('/backend/php/api/lecturer/sales.php', (req, res) => {
    res.json({
        success: true,
        data: {
            totalSales: 150000,
            totalPurchases: 30,
            uniqueStudents: 25,
            purchases: [
                {
                    id: '1',
                    handoutTitle: 'Introduction to Computer Science',
                    studentName: 'Student One',
                    studentMatric: 'STU001',
                    amount: 5000,
                    purchaseDate: new Date().toISOString()
                }
            ]
        }
    });
});

app.get('/backend/php/api/admin/users.php', (req, res) => {
    res.json({
        success: true,
        data: [
            {
                id: '1',
                fullName: 'Student One',
                email: 'student@test.com',
                userType: 'student',
                matricNumber: 'STU001',
                approved: true,
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                fullName: 'Lecturer One',
                email: 'lecturer@test.com',
                userType: 'lecturer',
                lecturerId: 'LEC001',
                approved: true,
                createdAt: new Date().toISOString()
            }
        ]
    });
});

app.get('/backend/php/api/admin/pending-approvals.php', (req, res) => {
    res.json({
        success: true,
        data: [
            {
                id: '3',
                fullName: 'New Student',
                email: 'newstudent@test.com',
                userType: 'student',
                matricNumber: 'STU002',
                createdAt: new Date().toISOString()
            }
        ]
    });
});

app.get('/backend/php/api/admin/stats.php', (req, res) => {
    res.json({
        success: true,
        data: {
            totalStudents: 50,
            totalLecturers: 10,
            pendingApprovals: 5,
            totalHandouts: 25
        }
    });
});

app.post('/backend/php/api/admin/approve.php', (req, res) => {
    res.json({
        success: true,
        message: 'User approved successfully'
    });
});

// Handle file uploads with multipart/form-data
if (multer) {
    const upload = multer({ dest: 'test-uploads/' });
    app.post('/backend/php/api/lecturer/upload.php', upload.single('file'), (req, res) => {
        const body = req.body;
        console.log('📤 Upload request received');
        console.log('   Title:', body.title);
        console.log('   Course Code:', body.courseCode);
        console.log('   Price:', body.price);
        console.log('   File:', req.file ? req.file.originalname : 'No file');
        
        // Clean up uploaded file (we don't need it for testing)
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        
        // Simulate successful upload
        setTimeout(() => {
            res.json({
                success: true,
                data: {
                    handoutId: 'handout-' + Date.now()
                },
                message: 'Handout uploaded successfully!'
            });
        }, 800);
    });
} else {
    // Fallback: handle without multer (for basic testing)
    app.post('/backend/php/api/lecturer/upload.php', (req, res) => {
        console.log('📤 Upload request received (simulated)');
        console.log('   Body:', Object.keys(req.body));
        
        // Simulate successful upload
        setTimeout(() => {
            res.json({
                success: true,
                data: {
                    handoutId: 'handout-' + Date.now()
                },
                message: 'Handout uploaded successfully!'
            });
        }, 800);
    });
}

// Additional endpoints that might be called
app.get('/backend/php/api/lecturer/recent-sales.php', (req, res) => {
    res.json({
        success: true,
        data: [
            {
                handoutTitle: 'Introduction to Computer Science',
                courseCode: 'CS101',
                studentName: 'Student One',
                studentMatric: 'STU001',
                amount: 5000,
                purchaseDate: new Date().toISOString()
            }
        ]
    });
});

app.get('/backend/php/api/handouts/download.php', (req, res) => {
    res.json({
        success: true,
        data: {
            downloadUrl: '/mock-file.pdf',
            fileName: 'handout.pdf'
        }
    });
});

// Catch all - serve index.html for SPA routing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'frontend', 'index.html'));
});

// Store mock data in memory (resets on server restart)
const mockData = {
    users: [],
    handouts: [
        {
            id: '1',
            title: 'Introduction to Computer Science',
            courseCode: 'CS101',
            lecturerName: 'Dr. John Doe',
            price: 5000,
            deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
            description: 'Basic concepts of computer science',
            fileType: 'pdf',
            createdAt: new Date().toISOString()
        },
        {
            id: '2',
            title: 'Database Management Systems',
            courseCode: 'CS201',
            lecturerName: 'Dr. Jane Smith',
            price: 7500,
            deadline: null,
            description: 'Learn about databases',
            fileType: 'pdf',
            createdAt: new Date().toISOString()
        },
        {
            id: '3',
            title: 'Web Development Fundamentals',
            courseCode: 'CS301',
            lecturerName: 'Prof. Mike Johnson',
            price: 6000,
            deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
            description: 'HTML, CSS, and JavaScript basics',
            fileType: 'pdf',
            createdAt: new Date().toISOString()
        }
    ],
    purchases: []
};

app.listen(PORT, () => {
    console.log('\n' + '='.repeat(50));
    console.log('🚀 MOCK API SERVER RUNNING');
    console.log('='.repeat(50));
    console.log(`\n✅ Server: http://localhost:${PORT}`);
    console.log('✅ Frontend: http://localhost:' + PORT);
    console.log('\n📝 This server provides mock responses');
    console.log('⚠️  Note: Data resets when server restarts\n');
    console.log('🎯 WHAT YOU CAN TEST:');
    console.log('   ✅ Register new accounts');
    console.log('   ✅ Login with any email/password');
    console.log('   ✅ Browse handouts');
    console.log('   ✅ Purchase handouts');
    console.log('   ✅ Upload handouts (lecturer)');
    console.log('   ✅ View sales reports');
    console.log('   ✅ Admin features');
    console.log('\n💡 Open http://localhost:' + PORT + ' in your browser');
    console.log('💡 Press Ctrl+C to stop the server\n');
    console.log('='.repeat(50) + '\n');
});




