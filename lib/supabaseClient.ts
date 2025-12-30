import { createClient } from "@supabase/supabase-js";

// Your Supabase project URL and anon key
const supabaseUrl = "https://qjacrteurstinkivyece.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFqYWNydGV1cnN0aW5raXZ5ZWNlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcwNzA2NTgsImV4cCI6MjA4MjY0NjY1OH0.18XVFXfuU0FyemQHSR71D7uUTzdP7BrdZco_E-j-ffo";

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
