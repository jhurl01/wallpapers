import { NextRequest, NextResponse } from 'next/server'
import stripe from '@/lib/stripe'
import { createAdminClient } from '@/lib/supabase/server'
import type Stripe from 'stripe'

// IMPORTANT: Use req.text() — NOT req.json() — to preserve the raw body for
// Stripe signature verification. This is the App Router pattern (no bodyParser config).
export async function POST(req: NextRequest) {
  const rawBody = await req.text()
  const sig = req.headers.get('stripe-signature')

  if (!sig) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 })
  }

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    console.error('[webhook] Signature verification failed:', msg)
    return NextResponse.json({ error: `Webhook error: ${msg}` }, { status: 400 })
  }

  const supabase = createAdminClient()

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        if (session.mode !== 'subscription') break

        const customerId = session.customer as string
        const subscriptionId = session.subscription as string

        // Primary lookup: find user by stripe_customer_id stored in profiles.
        const { data: profile } = await supabase
          .from('profiles')
          .select('id')
          .eq('stripe_customer_id', customerId)
          .maybeSingle()

        let userId = profile?.id

        // Fallback: look up via subscription metadata (set in create-checkout-session).
        if (!userId) {
          const subscription = await stripe.subscriptions.retrieve(subscriptionId)
          userId = subscription.metadata.supabase_user_id
        }

        if (!userId) {
          console.error('[webhook] checkout.session.completed: cannot resolve user for customer', customerId)
          // Return 200 so Stripe doesn't retry indefinitely for an unresolvable event.
          break
        }

        await supabase
          .from('profiles')
          .update({
            plan: 'pro',
            stripe_subscription_id: subscriptionId,
            stripe_customer_id: customerId,
            updated_at: new Date().toISOString(),
          })
          .eq('id', userId)

        break
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription
        const customerId = subscription.customer as string

        await supabase
          .from('profiles')
          .update({
            plan: 'free',
            stripe_subscription_id: null,
            updated_at: new Date().toISOString(),
          })
          .eq('stripe_customer_id', customerId)

        break
      }

      default:
        // Unhandled event type — return 200 so Stripe doesn't retry.
        break
    }
  } catch (err) {
    console.error('[webhook] Handler error:', err)
    // Return 500 so Stripe retries the event — don't silently swallow errors.
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }

  return NextResponse.json({ received: true })
}
