// Check if all required dependencies and tools are available
// Run with: node test/check-dependencies.js

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

let errors = [];
let warnings = [];
let info = [];

// Check Node.js
try {
    const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
    const nodeMajor = parseInt(nodeVersion.replace('v', '').split('.')[0]);
    if (nodeMajor >= 14) {
        info.push(`✅ Node.js: ${nodeVersion}`);
    } else {
        errors.push(`❌ Node.js version ${nodeVersion} is too old. Need 14+`);
    }
} catch (e) {
    errors.push('❌ Node.js not found. Please install Node.js 14+');
}

// Check npm
try {
    const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
    info.push(`✅ npm: ${npmVersion}`);
} catch (e) {
    errors.push('❌ npm not found');
}

// Check PHP
try {
    const phpVersion = execSync('php --version', { encoding: 'utf8' }).trim().split('\n')[0];
    const phpMatch = phpVersion.match(/PHP (\d+)\.(\d+)/);
    if (phpMatch) {
        const major = parseInt(phpMatch[1]);
        const minor = parseInt(phpMatch[2]);
        if (major > 7 || (major === 7 && minor >= 4)) {
            info.push(`✅ PHP: ${phpVersion}`);
        } else {
            errors.push(`❌ PHP version ${phpVersion} is too old. Need 7.4+`);
        }
    } else {
        info.push(`✅ PHP: ${phpVersion}`);
    }
} catch (e) {
    warnings.push('⚠️  PHP not found. PHP backend will not work');
}

// Check if node_modules exists
const nodeModulesPath = path.join(__dirname, '..', 'backend', 'nodejs', 'node_modules');
if (fs.existsSync(nodeModulesPath)) {
    info.push('✅ Node.js dependencies installed');
} else {
    warnings.push('⚠️  Node.js dependencies not installed. Run: cd backend/nodejs && npm install');
}

// Check package.json
const packageJsonPath = path.join(__dirname, '..', 'backend', 'nodejs', 'package.json');
if (fs.existsSync(packageJsonPath)) {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    info.push(`✅ package.json found (${packageJson.dependencies ? Object.keys(packageJson.dependencies).length : 0} dependencies)`);
} else {
    errors.push('❌ package.json not found');
}

// Check config files
const configFiles = [
    'config/firebase-config.example.js',
    'config/supabase-config.example.js',
    'config/payment-config.example.js'
];

configFiles.forEach(file => {
    const filePath = path.join(__dirname, '..', file);
    if (fs.existsSync(filePath)) {
        info.push(`✅ ${file} exists`);
    } else {
        warnings.push(`⚠️  ${file} not found`);
    }
});

// Check uploads directory
const uploadsPath = path.join(__dirname, '..', 'backend', 'uploads');
if (fs.existsSync(uploadsPath)) {
    info.push('✅ Uploads directory exists');
} else {
    warnings.push('⚠️  Uploads directory not found. Will be created on first upload');
}

console.log('🔍 Checking dependencies and environment...\n');

console.log('📊 Results:\n');

if (info.length > 0) {
    info.forEach(msg => console.log(`   ${msg}`));
}

if (warnings.length > 0) {
    console.log('\n⚠️  WARNINGS:');
    warnings.forEach(warn => console.log(`   ${warn}`));
}

if (errors.length > 0) {
    console.log('\n❌ ERRORS:');
    errors.forEach(err => console.log(`   ${err}`));
}

console.log('\n📋 Next Steps:');
if (errors.length === 0 && warnings.length === 0) {
    console.log('   ✅ Everything looks good!');
    console.log('   💡 Run: node test/mock-api-server.js to test frontend');
    console.log('   💡 Run: node test/validate-html.js to validate HTML');
} else if (errors.length === 0) {
    console.log('   ⚠️  Some warnings, but you can proceed');
    console.log('   💡 Fix warnings before production deployment');
} else {
    console.log('   ❌ Please fix errors before proceeding');
}

process.exit(errors.length > 0 ? 1 : 0);

