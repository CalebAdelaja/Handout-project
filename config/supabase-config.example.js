// Supabase Configuration
// Copy this file to supabase-config.js and add your credentials

const supabaseConfig = {
  url: "YOUR_SUPABASE_URL",
  anonKey: "YOUR_SUPABASE_ANON_KEY"
};

// Initialize Supabase Client
const supabase = supabase.createClient(supabaseConfig.url, supabaseConfig.anonKey);

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = supabaseConfig;
}

