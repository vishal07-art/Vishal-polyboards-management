import { createClient } from '@supabase/supabase-js';

// These NEXT_PUBLIC_* vars are inlined at build time and run in the browser.
// The publishable/anon key is safe to expose — access is enforced by
// Row Level Security + Supabase Auth (see supabase/schema.sql).
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = url && key ? createClient(url, key) : null;
