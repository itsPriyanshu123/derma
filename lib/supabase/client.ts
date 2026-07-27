'use client'

import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

/** True when the public Supabase env vars are present in this build. */
export const isSupabaseConfigured = Boolean(url && anon)

let browserClient: SupabaseClient | null = null

/**
 * Returns a singleton Supabase browser client, or null if the project
 * hasn't been configured with env vars yet. The session is persisted in
 * localStorage by default, which powers admin auth.
 */
export function getSupabaseBrowser(): SupabaseClient | null {
  if (!url || !anon) return null
  if (!browserClient) {
    browserClient = createClient(url, anon)
  }
  return browserClient
}
