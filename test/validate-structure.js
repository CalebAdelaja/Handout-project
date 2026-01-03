// Project Structure Validation
// Run with: node test/validate-structure.js

const fs = require('fs');
const path = require('path');

const requiredFiles = [
    // Configuration
    'config/firebase-config.example.js',
    'config/supabase-config.example.js',
    'config/payment-config.example.js',
    
    // Frontend
    'frontend/index.html',
    'frontend/assets/css/style.css',
    'frontend/assets/js/common.js',
    'frontend/auth/login.html',
    'frontend/auth/register.html',
    
    // Student pages
    'frontend/student/dashboard.html',
    'frontend/student/browse.html',
    'frontend/student/preview.html',
    'frontend/student/payment.html',
    'frontend/student/purchases.html',
    'frontend/student/download.html',
    
    // Lecturer pages
    'frontend/lecturer/dashboard.html',
    'frontend/lecturer/upload.html',
    'frontend/lecturer/handouts.html',
    'frontend/lecturer/sales.html',
    
    // Admin pages
    'frontend/admin/dashboard.html',
    'frontend/admin/users.html',
    'frontend/admin/approvals.html',
    
    // Backend PHP
    'backend/php/api/config.php',
    'backend/php/api/auth/login.php',
    'backend/php/api/auth/register.php',
    'backend/php/api/handouts/list.php',
    'backend/php/api/handouts/get.php',
    'backend/php/api/handouts/download.php',
    'backend/php/api/student/purchases.php',
    'backend/php/api/lecturer/upload.php',
    'backend/php/api/lecturer/handouts.php',
    'backend/php/api/lecturer/sales.php',
    'backend/php/api/payment/process.php',
    'backend/php/api/admin/users.php',
    'backend/php/api/admin/approve.php',
    
    // Backend Node.js
    'backend/nodejs/server.js',
    'backend/nodejs/package.json',
    'backend/nodejs/routes/auth.js',
    'backend/nodejs/routes/handouts.js',
    'backend/nodejs/controllers/authController.js',
    'backend/nodejs/middleware/auth.js',
    'backend/nodejs/config/database.js',
    
    // Database
    'database/schema.sql',
    
    // Documentation
    'README.md',
    'SETUP.md'
];

const requiredDirs = [
    'frontend',
    'frontend/auth',
    'frontend/student',
    'frontend/lecturer',
    'frontend/admin',
    'frontend/assets/css',
    'frontend/assets/js',
    'backend/php/api',
    'backend/nodejs',
    'backend/uploads',
    'config',
    'database'
];

let missingFiles = [];
let missingDirs = [];

console.log('🔍 Validating project structure...\n');

// Check directories
requiredDirs.forEach(dir => {
    const dirPath = path.join(__dirname, '..', dir);
    if (!fs.existsSync(dirPath)) {
        missingDirs.push(dir);
    }
});

// Check files
requiredFiles.forEach(file => {
    const filePath = path.join(__dirname, '..', file);
    if (!fs.existsSync(filePath)) {
        missingFiles.push(file);
    }
});

console.log(`📊 Structure Validation Results:\n`);
console.log(`✅ Directories checked: ${requiredDirs.length}`);
console.log(`✅ Files checked: ${requiredFiles.length}`);
console.log(`❌ Missing directories: ${missingDirs.length}`);
console.log(`❌ Missing files: ${missingFiles.length}\n`);

if (missingDirs.length > 0) {
    console.log('❌ MISSING DIRECTORIES:');
    missingDirs.forEach(dir => console.log(`   ${dir}`));
}

if (missingFiles.length > 0) {
    console.log('\n❌ MISSING FILES:');
    missingFiles.forEach(file => console.log(`   ${file}`));
}

if (missingFiles.length === 0 && missingDirs.length === 0) {
    console.log('✅ Project structure is complete!');
    process.exit(0);
} else {
    console.log('\n❌ Structure validation failed!');
    process.exit(1);
}









