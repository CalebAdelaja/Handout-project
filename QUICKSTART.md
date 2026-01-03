# Quick Start Guide

Get the Handout Management System up and running in 5 minutes!

## Prerequisites Check

```bash
# Check PHP version (need 7.4+)
php --version

# Check Node.js version (need 14+)
node --version

# Check npm
npm --version
```

## Quick Setup

### 1. Database Setup (5 minutes)

1. **Create Supabase Project**
   - Go to https://supabase.com
   - Create new project
   - Copy URL and anon key

2. **Run Database Schema**
   - In Supabase SQL Editor, run `database/schema.sql`
   - This creates all necessary tables

3. **Create Firebase Project** (Optional for now)
   - Go to https://console.firebase.google.com
   - Create project
   - Enable Email/Password authentication

### 2. Configure Application (2 minutes)

**PHP Configuration:**
```bash
# Edit backend/php/api/config.php
# Add your Supabase credentials
```

**Node.js Configuration:**
```bash
cd backend/nodejs
cp .env.example .env
# Edit .env and add your credentials
```

**Frontend Configuration:**
```bash
# Copy config files
cp config/firebase-config.example.js config/firebase-config.js
cp config/supabase-config.example.js config/supabase-config.js
# Edit and add your credentials
```

### 3. Install Dependencies (1 minute)

```bash
cd backend/nodejs
npm install
```

### 4. Start Servers (1 minute)

**Terminal 1 - Node.js:**
```bash
cd backend/nodejs
npm start
```

**Terminal 2 - PHP:**
```bash
cd backend/php
php -S localhost:8000
```

### 5. Access Application

Open browser: `http://localhost:8000`

## Create First Admin User

1. Register normally (as student or lecturer)
2. In Supabase SQL Editor, run:
```sql
UPDATE users 
SET user_type = 'admin', approved = TRUE 
WHERE email = 'your-email@example.com';
```

Or manually insert:
```sql
INSERT INTO users (full_name, email, password_hash, user_type, approved)
VALUES ('Admin', 'admin@test.com', '$2a$10$hashedpassword', 'admin', TRUE);
```

## Test the Application

1. **As Admin:**
   - Login with admin account
   - Go to "Pending Approvals"
   - Approve test users

2. **As Lecturer:**
   - Register/Login as lecturer
   - Upload a handout
   - Set price and deadline
   - View sales

3. **As Student:**
   - Register/Login as student
   - Browse handouts
   - Purchase a handout
   - Download purchased handout

## Common Issues

### "Connection refused" errors
- Check if servers are running
- Verify port numbers (3000 for Node.js, 8000 for PHP)

### "Database connection failed"
- Verify Supabase credentials
- Check if Supabase project is active
- Ensure schema.sql was run

### "File upload failed"
- Check `backend/uploads/` directory exists
- Verify write permissions: `chmod 755 backend/uploads`

### "Authentication failed"
- Check JWT_SECRET in .env
- Verify user is approved in database

## Next Steps

- Read `SETUP.md` for detailed configuration
- Read `README.md` for feature overview
- Check `PROJECT_STRUCTURE.md` for code organization

## Production Deployment

See `SETUP.md` for production deployment checklist and security recommendations.

