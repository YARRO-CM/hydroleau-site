import { createClient } from '@supabase/supabase-js'

// TEMPORAIRE: Hardcoded pour debug (à remplacer par env variables plus tard)
const supabaseUrl = 'https://jvgognwyntxqtemyazeo.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp2Z29nbnd5bnR4cXRlbXlhemVvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2Mjk5OTEsImV4cCI6MjA3OTIwNTk5MX0.FNtSsiwntDwdnuE-Z4fsrm0t0S6HezXgXUtstXWgI2E'

console.log('✅ Supabase client initialized with hardcoded values')

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
