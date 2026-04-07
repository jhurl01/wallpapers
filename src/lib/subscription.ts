import { createClient } from '@/lib/supabase/server'
import type { UserProfile } from '@/types'

// Returns the caller's profile, or a synthetic free-tier profile if the row
// doesn't exist yet (race between signup trigger and first page load).
// Fails open: DB errors return free plan so the user is never blocked by infra issues.
export async function getUserProfile(): Promise<UserProfile | null> {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('profiles')
    .select('id, plan, stripe_customer_id, stripe_subscription_id')
    .eq('id', user.id)
    .maybeSingle()

  if (error || !data) {
    return { id: user.id, plan: 'free', stripe_customer_id: null, stripe_subscription_id: null }
  }

  return data as UserProfile
}
