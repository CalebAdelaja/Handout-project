// API Endpoints Validation
// Run with: node test/validate-api-endpoints.js

const fs = require('fs');
const path = require('path');

const phpApiFiles = [
    'backend/php/api/auth/login.php',
    'backend/php/api/auth/register.php',
    'backend/php/api/handouts/list.php',
    'backend/php/api/handouts/get.php',
    'backend/php/api/handouts/download.php',
    'backend/php/api/student/purchases.php',
    'backend/php/api/lecturer/upload.php',
    'backend/php/api/lecturer/handouts.php',
    'backend/php/api/lecturer/sales.php',
    'backend/php/api/lecturer/stats.php',
    'backend/php/api/payment/process.php',
    'backend/php/api/admin/users.php',
    'backend/php/api/admin/approve.php',
    'backend/php/api/admin/pending-approvals.php'
];

const nodejsRoutes = [
    'backend/nodejs/routes/auth.js',
    'backend/nodejs/routes/handouts.js',
    'backend/nodejs/routes/student.js',
    'backend/nodejs/routes/lecturer.js',
    'backend/nodejs/routes/admin.js',
    'backend/nodejs/routes/payment.js'
];

let errors = [];
let warnings = [];

function validatePHPFile(filePath) {
    const fullPath = path.join(__dirname, '..', filePath);
    
    if (!fs.existsSync(fullPath)) {
        errors.push(`❌ Missing: ${filePath}`);
        return;
    }
    
    const content = fs.readFileSync(fullPath, 'utf8');
    
    // Check for required components
    if (!content.includes('require_once') && !content.includes('require')) {
        warnings.push(`⚠️  No config include in: ${filePath}`);
    }
    
    if (!content.includes('sendResponse')) {
        warnings.push(`⚠️  No sendResponse usage in: ${filePath}`);
    }
    
    // Check for security
    if (content.includes('$_GET') && !content.includes('htmlspecialchars') && !content.includes('filter_input')) {
        warnings.push(`⚠️  Potential XSS vulnerability in: ${filePath}`);
    }
    
    // Check for error handling
    if (!content.includes('try') && !content.includes('if')) {
        warnings.push(`⚠️  No error handling in: ${filePath}`);
    }
}

function validateNodeRoute(filePath) {
    const fullPath = path.join(__dirname, '..', filePath);
    
    if (!fs.existsSync(fullPath)) {
        errors.push(`❌ Missing: ${filePath}`);
        return;
    }
    
    const content = fs.readFileSync(fullPath, 'utf8');
    
    // Check for express router
    if (!content.includes('express') && !content.includes('router')) {
        errors.push(`❌ Not a valid Express route: ${filePath}`);
    }
    
    // Check for module.exports
    if (!content.includes('module.exports')) {
        errors.push(`❌ Missing module.exports in: ${filePath}`);
    }
}

console.log('🔍 Validating API endpoints...\n');

phpApiFiles.forEach(validatePHPFile);
nodejsRoutes.forEach(validateNodeRoute);

console.log(`📊 API Validation Results:\n`);
console.log(`✅ PHP endpoints checked: ${phpApiFiles.length}`);
console.log(`✅ Node.js routes checked: ${nodejsRoutes.length}`);
console.log(`❌ Errors: ${errors.length}`);
console.log(`⚠️  Warnings: ${warnings.length}\n`);

if (errors.length > 0) {
    console.log('❌ ERRORS:');
    errors.forEach(err => console.log(`   ${err}`));
}

if (warnings.length > 0) {
    console.log('\n⚠️  WARNINGS:');
    warnings.forEach(warn => console.log(`   ${warn}`));
}

if (errors.length === 0) {
    console.log('✅ All API endpoints structure is valid!');
    process.exit(0);
} else {
    console.log('\n❌ API validation failed!');
    process.exit(1);
}









