const { createClient } = require('@supabase/supabase-js');
const admin = require('firebase-admin');

// Supabase configuration
const supabaseUrl = process.env.SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseKey = process.env.SUPABASE_KEY || 'YOUR_SUPABASE_KEY';

// Initialize Supabase client
const supabase = createClient(supabaseUrl, supabaseKey);

// Firebase Admin configuration
let firebaseAdmin = null;

if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    try {
        const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
        admin.initializeApp({
            credential: admin.credential.cert(serviceAccount)
        });
        firebaseAdmin = admin;
    } catch (error) {
        console.error('Firebase Admin initialization error:', error);
    }
}

// Get Supabase client
const getSupabaseClient = () => {
    return supabase;
};

// Get Firebase Admin
const getFirebaseAdmin = () => {
    return firebaseAdmin;
};

module.exports = {
    getSupabaseClient,
    getFirebaseAdmin,
    supabase,
    firebaseAdmin
};

