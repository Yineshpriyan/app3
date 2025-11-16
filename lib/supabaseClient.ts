import { createClient } from '@supabase/supabase-js';

// Get Supabase credentials from environment variables
const supabaseUrl = process.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.PUBLIC_SUPABASE_ANON_KEY;

// Check if the environment variables are set
if (!supabaseUrl || !supabaseAnonKey) {
  const errorMsg = "Supabase URL and anon key are not set. Make sure you have a .env file with PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY, or have them set in your deployment environment.";
  
  // Display a user-friendly error on the screen
  const root = document.getElementById('root');
  if (root) {
      root.innerHTML = `
        <div style="font-family: sans-serif; padding: 2rem; text-align: center; background-color: #1e293b; color: #fecaca; border: 1px solid #ef4444; border-radius: 0.5rem; margin: 2rem;">
          <h1 style="font-size: 1.5rem; font-weight: bold; color: #f87171;">Configuration Error</h1>
          <p style="margin-top: 1rem;">${errorMsg}</p>
          <p style="margin-top: 0.5rem; font-size: 0.875rem; color: #94a3b8;">Please follow the setup instructions in the README.md file.</p>
        </div>
      `;
  }
  
  // Also log to console and throw an error to stop execution
  console.error(errorMsg);
  throw new Error(errorMsg);
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
