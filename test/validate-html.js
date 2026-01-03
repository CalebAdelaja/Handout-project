// HTML Validation Script
// Run with: node test/validate-html.js

const fs = require('fs');
const path = require('path');

const htmlFiles = [
    'frontend/index.html',
    'frontend/auth/login.html',
    'frontend/auth/register.html',
    'frontend/student/dashboard.html',
    'frontend/student/browse.html',
    'frontend/student/preview.html',
    'frontend/student/payment.html',
    'frontend/student/purchases.html',
    'frontend/student/download.html',
    'frontend/lecturer/dashboard.html',
    'frontend/lecturer/upload.html',
    'frontend/lecturer/handouts.html',
    'frontend/lecturer/sales.html',
    'frontend/admin/dashboard.html',
    'frontend/admin/users.html',
    'frontend/admin/approvals.html'
];

let errors = [];
let warnings = [];

function checkFile(filePath) {
    const fullPath = path.join(__dirname, '..', filePath);
    
    if (!fs.existsSync(fullPath)) {
        errors.push(`❌ Missing file: ${filePath}`);
        return;
    }
    
    const content = fs.readFileSync(fullPath, 'utf8');
    
    // Basic checks
    if (!content.includes('<!DOCTYPE html>')) {
        warnings.push(`⚠️  Missing DOCTYPE in: ${filePath}`);
    }
    
    if (!content.includes('<html')) {
        errors.push(`❌ Missing <html> tag in: ${filePath}`);
    }
    
    if (!content.includes('</html>')) {
        errors.push(`❌ Missing closing </html> tag in: ${filePath}`);
    }
    
    if (!content.includes('<head>')) {
        errors.push(`❌ Missing <head> tag in: ${filePath}`);
    }
    
    if (!content.includes('<body>')) {
        errors.push(`❌ Missing <body> tag in: ${filePath}`);
    }
    
    // Check for common issues
    const openTags = (content.match(/<[^/][^>]*>/g) || []).length;
    const closeTags = (content.match(/<\/[^>]+>/g) || []).length;
    
    if (Math.abs(openTags - closeTags) > 5) {
        warnings.push(`⚠️  Possible unclosed tags in: ${filePath} (${openTags} open, ${closeTags} close)`);
    }
    
    // Check for script tags
    if (content.includes('onclick') && !content.includes('addEventListener')) {
        warnings.push(`⚠️  Using inline onclick in: ${filePath} (consider addEventListener)`);
    }
    
    // Check for required assets
    if (filePath.includes('student/') || filePath.includes('lecturer/') || filePath.includes('admin/')) {
        if (!content.includes('../assets/css/style.css')) {
            warnings.push(`⚠️  Missing CSS link in: ${filePath}`);
        }
        if (!content.includes('../assets/js/common.js')) {
            warnings.push(`⚠️  Missing common.js in: ${filePath}`);
        }
    }
}

console.log('🔍 Validating HTML files...\n');

htmlFiles.forEach(checkFile);

console.log(`\n📊 Validation Results:\n`);
console.log(`✅ Files checked: ${htmlFiles.length}`);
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

if (errors.length === 0 && warnings.length === 0) {
    console.log('✅ All HTML files passed validation!');
    process.exit(0);
} else if (errors.length === 0) {
    console.log('\n✅ No critical errors found!');
    process.exit(0);
} else {
    console.log('\n❌ Validation failed!');
    process.exit(1);
}









