# Testing Guide

This directory contains testing scripts to validate your application without launching the full server stack.

## Available Tests

### 1. Validate HTML Files
Checks all HTML files for structure, syntax, and common issues.

```bash
node test/validate-html.js
```

**Checks:**
- DOCTYPE declaration
- HTML structure
- Tag matching
- Asset references
- Common best practices

### 2. Validate Project Structure
Verifies that all required files and directories exist.

```bash
node test/validate-structure.js
```

**Checks:**
- Required directories
- Required files
- File organization

### 3. Validate API Endpoints
Validates PHP and Node.js API files for structure and security.

```bash
node test/validate-api-endpoints.js
```

**Checks:**
- File existence
- Code structure
- Security considerations
- Error handling

### 4. Check Dependencies
Verifies that all required tools and dependencies are installed.

```bash
node test/check-dependencies.js
```

**Checks:**
- Node.js version (14+)
- npm availability
- PHP version (7.4+)
- Installed dependencies
- Configuration files

### 5. Mock API Server
Runs a mock server to test frontend without backend.

```bash
node test/mock-api-server.js
```

Then open: `http://localhost:8080`

**Features:**
- Serves frontend files
- Provides mock API responses
- No database required
- Perfect for UI testing

## Running All Tests

You can run all validation tests at once:

```bash
# On Windows
node test/validate-html.js && node test/validate-structure.js && node test/validate-api-endpoints.js && node test/check-dependencies.js

# On Linux/Mac
node test/validate-html.js && \
node test/validate-structure.js && \
node test/validate-api-endpoints.js && \
node test/check-dependencies.js
```

## Testing Workflow

### Step 1: Static Validation
```bash
node test/validate-html.js
node test/validate-structure.js
node test/validate-api-endpoints.js
```

### Step 2: Check Environment
```bash
node test/check-dependencies.js
```

### Step 3: Test Frontend with Mock API
```bash
node test/mock-api-server.js
```

Then:
1. Open `http://localhost:8080`
2. Test all frontend pages
3. Verify UI interactions
4. Check form validations
5. Test navigation

### Step 4: Manual Code Review
- Review PHP files for security
- Check JavaScript for errors
- Verify CSS styling
- Test responsive design

## Mock API Endpoints

The mock server provides these endpoints:

- `POST /backend/php/api/auth/login.php` - Mock login
- `POST /backend/php/api/auth/register.php` - Mock registration
- `GET /backend/php/api/handouts/list.php` - Mock handouts list
- `GET /backend/php/api/handouts/get.php` - Mock handout details
- `GET /backend/php/api/student/purchases.php` - Mock purchases
- `POST /backend/php/api/payment/process.php` - Mock payment
- `GET /backend/php/api/lecturer/handouts.php` - Mock lecturer handouts
- `GET /backend/php/api/admin/users.php` - Mock users list

## What to Test

### Frontend Testing (with Mock Server)
- [ ] Login page loads and displays correctly
- [ ] Registration form validates input
- [ ] Navigation works between pages
- [ ] Student can browse handouts
- [ ] Student can view handout details
- [ ] Payment form displays correctly
- [ ] Lecturer can access upload page
- [ ] Admin can view dashboard
- [ ] All pages are responsive
- [ ] CSS styling is consistent

### Code Validation
- [ ] All HTML files are valid
- [ ] No broken file references
- [ ] JavaScript functions are defined
- [ ] API endpoints exist
- [ ] Database schema is complete

### Security Checks
- [ ] No hardcoded credentials
- [ ] Input validation present
- [ ] XSS protection considered
- [ ] SQL injection prevention
- [ ] File upload validation

## Troubleshooting

### "Cannot find module" errors
- Run `npm install` in `backend/nodejs/`
- Ensure Node.js is installed

### Mock server not responding
- Check if port 8080 is available
- Try a different port in `mock-api-server.js`

### Validation errors
- Fix errors before proceeding
- Warnings can be addressed later

## Next Steps After Testing

1. **Fix any errors** found in validation
2. **Address warnings** for better code quality
3. **Test with real backend** once database is set up
4. **Deploy to staging** environment
5. **Perform integration testing** with real data

## Production Testing

Before production deployment:
- [ ] Run all validation tests
- [ ] Test with real database
- [ ] Test payment gateway integration
- [ ] Perform security audit
- [ ] Load testing
- [ ] Cross-browser testing









