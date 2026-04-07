import type { SupabaseClient } from '@supabase/supabase-js'
import type { GeneratedEmail } from '@/types'

export async function getCachedEmail(
  supabase: SupabaseClient,
  invoiceId: string,
  dayOffset: number
): Promise<GeneratedEmail | null> {
  const { data, error } = await supabase
    .from('email_cache')
    .select('subject, body_html')
    .eq('invoice_id', invoiceId)
    .eq('day_offset', dayOffset)
    .maybeSingle()

  if (error || !data) return null
  return { subject: data.subject, bodyHtml: data.body_html }
}

export async function setCachedEmail(
  supabase: SupabaseClient,
  invoiceId: string,
  dayOffset: number,
  email: GeneratedEmail
): Promise<void> {
  await supabase.from('email_cache').insert({
    invoice_id: invoiceId,
    day_offset: dayOffset,
    subject: email.subject,
    body_html: email.bodyHtml,
  })
}
