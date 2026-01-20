import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "YOUR_PROJECT_URL";   // from Supabase dashboard
const supabaseAnonKey = "YOUR_ANON_KEY";  // anon/public key

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
