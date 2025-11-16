// FIX: Cannot find type definition file for 'vite/client'. The reference is removed to resolve this.

import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Get Supabase credentials from Vite's environment variables
// FIX: Property 'env' does not exist on type 'ImportMeta'. Using a type assertion to work around the missing Vite types.
const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL;
// FIX: Property 'env' does not exist on type 'ImportMeta'. Using a type assertion to work around the missing Vite types.
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY;

let supabase: SupabaseClient | null = null;

if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
} else {
  console.error("Configuration Error: Supabase URL and/or anon key are not set. Make sure you have set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file or deployment environment.");
}

export { supabase };