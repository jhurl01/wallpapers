import { createBrowserClient } from '@supabase/ssr'

// Singleton browser client — avoids creating multiple GoTrue instances.
// Use only in Client Components ('use client').
let client: ReturnType<typeof createBrowserClient> | null = null

export function createClient() {
  if (client) return client
  client = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
  return client
}
