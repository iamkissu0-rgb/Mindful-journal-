
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://oppsuvlqmcdkqfdfnshj.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9wcHN1dmxxbWNka3FmZGZuc2hqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY4MzgwOTAsImV4cCI6MjA4MjQxNDA5MH0.gvx-zGPP5VY4BW-tHDXyxEPiEDi7PafmJZJJviH8ibI';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
