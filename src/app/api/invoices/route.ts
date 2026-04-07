import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('invoices')
    .select('*')
    .order('due_date', { ascending: true })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(req: NextRequest) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const { client_name, client_email, amount, due_date } = body

  if (!client_name || !client_email || !amount || !due_date) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  if (typeof amount !== 'number' || amount <= 0) {
    return NextResponse.json({ error: 'Amount must be a positive number' }, { status: 400 })
  }

  // --- Free tier limit check ---
  // Count active (non-paid) invoices. RLS already scopes this to the current user.
  const { count, error: countError } = await supabase
    .from('invoices')
    .select('id', { count: 'exact', head: true })
    .neq('status', 'paid')

  if (countError) {
    return NextResponse.json({ error: 'Failed to verify invoice limit' }, { status: 500 })
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('plan')
    .eq('id', user.id)
    .maybeSingle()

  const plan = profile?.plan ?? 'free'

  if (plan === 'free' && (count ?? 0) >= 3) {
    return NextResponse.json(
      { error: 'INVOICE_LIMIT_REACHED', message: 'Free plan is limited to 3 active invoices.' },
      { status: 403 }
    )
  }
  // --- End limit check ---

  const { data, error } = await supabase
    .from('invoices')
    .insert({ user_id: user.id, client_name, client_email, amount, due_date })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data, { status: 201 })
}
