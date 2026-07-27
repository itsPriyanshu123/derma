import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

/**
 * Creates a Supabase client for reading data in Server Components.
 * Uses the anon key — public read access is controlled by RLS policies.
 * Returns null if the project isn't configured, so callers can fall back
 * to static content.
 */
export function getSupabaseServer(): SupabaseClient | null {
  if (!url || !anon) return null
  return createClient(url, anon, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
