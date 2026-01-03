# Setup Guide - Handout Management System

This guide will help you set up and run the Handout Management System on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed:

- **PHP 7.4+** with extensions: `curl`, `json`, `mbstring`
- **Node.js 14+** and npm
- **Composer** (optional, for PHP dependencies)
- **Firebase Account** - Create a project at [Firebase Console](https://console.firebase.google.com/)
- **Supabase Account** - Create a project at [Supabase](https://supabase.com/)

## Step 1: Database Setup

### Supabase Setup

1. Create a new project in Supabase
2. Go to SQL Editor and run the schema from `database/schema.sql`
3. Copy your Supabase URL and anon key from Settings > API

### Firebase Setup

1. Create a new Firebase project
2. Enable Authentication (Email/Password)
3. Set up Firestore Database (optional, for real-time features)
4. Copy your Firebase configuration from Project Settings
5. For production, set up Firebase Admin SDK service account

## Step 2: Configuration

### PHP Configuration

1. Copy `config/firebase-config.example.js` to `config/firebase-config.js`
2. Copy `config/supabase-config.example.js` to `config/supabase-config.js`
3. Copy `config/payment-config.example.js` to `config/payment-config.js`
4. Update these files with your actual credentials

5. Update `backend/php/api/config.php` with your Supabase and Firebase credentials:
   ```php
   define('SUPABASE_URL', 'your_supabase_url');
   define('SUPABASE_KEY', 'your_supabase_key');
   define('FIREBASE_PROJECT_ID', 'your_firebase_project_id');
   ```

### Node.js Configuration

1. Navigate to `backend/nodejs/`
2. Copy `.env.example` to `.env`
3. Update `.env` with your credentials:
   ```
   PORT=3000
   JWT_SECRET=your-secret-key
   SUPABASE_URL=your_supabase_url
   SUPABASE_KEY=your_supabase_key
   ```

## Step 3: Install Dependencies

### Node.js Dependencies

```bash
cd backend/nodejs
npm install
```

## Step 4: Create Upload Directory

Ensure the uploads directory exists and is writable:

```bash
mkdir -p backend/uploads
chmod 755 backend/uploads
```

## Step 5: Start Servers

### Start Node.js Server

```bash
cd backend/nodejs
npm start
# Or for development with auto-reload:
npm run dev
```

The Node.js server will run on `http://localhost:3000`

### Start PHP Server

```bash
cd backend/php
php -S localhost:8000
```

Or use Apache/Nginx with proper configuration.

## Step 6: Access the Application

1. Open your browser and navigate to `http://localhost:8000` (or your PHP server URL)
2. The application should load the homepage

## Step 7: Create Admin Account

1. Register a new account with user type "admin" (you may need to manually set this in the database)
2. Or use the default admin account created by the schema (update password hash)
3. Approve the admin account in the database:
   ```sql
   UPDATE users SET approved = TRUE WHERE user_type = 'admin';
   ```

## Step 8: Payment Gateway Setup (Optional)

For production, integrate a payment gateway:

1. **Stripe**: Get API keys from [Stripe Dashboard](https://dashboard.stripe.com/)
2. **PayPal**: Get credentials from [PayPal Developer](https://developer.paypal.com/)
3. **Flutterwave**: Get keys from [Flutterwave Dashboard](https://dashboard.flutterwave.com/)

Update `config/payment-config.js` and `backend/nodejs/.env` with your payment gateway credentials.

## Troubleshooting

### PHP Errors

- Ensure PHP extensions are installed: `php -m`
- Check PHP error logs
- Verify file permissions on uploads directory

### Node.js Errors

- Check Node.js version: `node --version` (should be 14+)
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check `.env` file configuration

### Database Connection Issues

- Verify Supabase URL and key are correct
- Check Supabase project is active
- Ensure database schema is properly set up

### File Upload Issues

- Check `backend/uploads/` directory permissions
- Verify `MAX_FILE_SIZE` in `backend/php/api/config.php`
- Check PHP `upload_max_filesize` in `php.ini`

## Production Deployment

### Security Checklist

- [ ] Change all default passwords
- [ ] Use strong JWT secret
- [ ] Enable HTTPS
- [ ] Set up proper CORS policies
- [ ] Use environment variables for secrets
- [ ] Enable Firebase security rules
- [ ] Set up proper file storage (S3, Cloud Storage, etc.)
- [ ] Implement rate limiting
- [ ] Set up error logging and monitoring

### Recommended Hosting

- **Frontend**: Netlify, Vercel, or GitHub Pages
- **PHP Backend**: Heroku, DigitalOcean, or AWS
- **Node.js Backend**: Heroku, Railway, or AWS Lambda
- **Database**: Supabase (hosted PostgreSQL)
- **File Storage**: AWS S3, Google Cloud Storage, or Firebase Storage

## Support

For issues or questions, please check:
- README.md for general information
- Code comments for implementation details
- Database schema.sql for data structure

## License

MIT License

