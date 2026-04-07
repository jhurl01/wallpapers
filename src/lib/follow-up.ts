import { differenceInCalendarDays, parseISO } from 'date-fns'
import { createAdminClient } from '@/lib/supabase/server'
import { generateFollowUpEmail } from '@/lib/openai'
import { getCachedEmail, setCachedEmail } from '@/lib/ai-cache'
import { sendEmail } from '@/lib/resend'
import type { Invoice } from '@/types'

const TARGET_OFFSETS = [0, 3, 7]

export interface FollowUpResult {
  processed: number
  sent: number
  errors: string[]
}

export async function runFollowUpJob(): Promise<FollowUpResult> {
  const supabase = createAdminClient()
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // 1. Auto-update status: upcoming → overdue
  await supabase
    .from('invoices')
    .update({ status: 'overdue' })
    .eq('status', 'upcoming')
    .lt('due_date', today.toISOString().split('T')[0])

  // 2. Fetch all non-paid invoices
  const { data: invoices, error: fetchError } = await supabase
    .from('invoices')
    .select('*')
    .neq('status', 'paid')

  if (fetchError) {
    throw new Error(`Failed to fetch invoices: ${fetchError.message}`)
  }

  // 3. Priority sending: fetch plans for all distinct user_ids in this batch,
  //    then sort so pro user invoices are processed first.
  const userIds = [...new Set((invoices ?? []).map(i => i.user_id))]

  const { data: profiles } = userIds.length > 0
    ? await supabase.from('profiles').select('id, plan').in('id', userIds)
    : { data: [] }

  const planMap = new Map<string, string>()
  for (const p of profiles ?? []) {
    planMap.set(p.id, p.plan)
  }

  const rows = ((invoices ?? []) as Invoice[]).sort((a, b) => {
    const aPriority = planMap.get(a.user_id) === 'pro' ? 0 : 1
    const bPriority = planMap.get(b.user_id) === 'pro' ? 0 : 1
    return aPriority - bPriority
  })

  const errors: string[] = []
  let sent = 0

  for (const invoice of rows) {
    try {
      const dueDate = parseISO(invoice.due_date)
      const daysSinceDue = differenceInCalendarDays(today, dueDate)

      // Find which target offsets are due and haven't been sent yet
      const eligibleOffsets = TARGET_OFFSETS.filter(
        offset => daysSinceDue === offset && !invoice.sent_offsets.includes(offset)
      )

      if (eligibleOffsets.length === 0) continue

      // If the invoice was added late and multiple offsets are eligible,
      // send only the highest (most urgent) one to avoid email spam.
      const offsetToSend = Math.max(...eligibleOffsets)

      // Get or generate the email content
      let email = await getCachedEmail(supabase, invoice.id, offsetToSend)
      if (!email) {
        email = await generateFollowUpEmail(invoice, offsetToSend)
        await setCachedEmail(supabase, invoice.id, offsetToSend, email)
      }

      // Send the email
      await sendEmail({
        to: invoice.client_email,
        subject: email.subject,
        bodyHtml: email.bodyHtml,
      })

      // Mark this offset as sent (array_append is atomic)
      await supabase
        .from('invoices')
        .update({
          sent_offsets: [...invoice.sent_offsets, offsetToSend],
          last_follow_up_sent_at: new Date().toISOString(),
        })
        .eq('id', invoice.id)

      sent++
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      errors.push(`Invoice ${invoice.id} (${invoice.client_name}): ${msg}`)
      console.error(`[follow-up] Error processing invoice ${invoice.id}:`, err)
    }
  }

  return { processed: rows.length, sent, errors }
}
