import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://pxmnxudkkrlusunehlcz.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB4bW54dWRra3JsdXN1bmVobGN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUwNDUzODksImV4cCI6MjA5MDYyMTM4OX0.uCqNDS72D1E_YKjgedRXdPh5gSzBlsFf_2Ay8criUJI";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);