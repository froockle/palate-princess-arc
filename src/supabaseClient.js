import { createClient } from '@supabase/supabase-js'

// You need to replace these with your actual Supabase project credentials
// Get these from your Supabase project dashboard at https://supabase.com/dashboard
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)