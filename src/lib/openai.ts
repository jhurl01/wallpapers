import OpenAI from 'openai'
import type { Invoice, GeneratedEmail } from '@/types'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

const TONE_MAP: Record<number, string> = {
  0: 'friendly and polite',
  3: 'firm and professional',
  7: 'urgent and direct',
}

export async function generateFollowUpEmail(
  invoice: Invoice,
  dayOffset: number
): Promise<GeneratedEmail> {
  const tone = TONE_MAP[dayOffset] ?? 'professional'
  const amount = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(invoice.amount)
  const dueDate = new Date(invoice.due_date + 'T00:00:00').toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  })
  const overdueLabel = dayOffset === 0
    ? 'due today'
    : `${dayOffset} days overdue`

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'system',
        content: `You are a professional accounts receivable assistant helping freelancers collect payment.
Write invoice follow-up emails that are ${tone}.
Always return valid JSON with exactly two fields: "subject" (string) and "bodyHtml" (string with basic HTML).
The bodyHtml should use simple HTML: <p>, <strong>, <br>. No CSS, no complex markup.`,
      },
      {
        role: 'user',
        content: `Write an invoice follow-up email.
Client name: ${invoice.client_name}
Amount: ${amount}
Due date: ${dueDate}
Status: ${overdueLabel}
Tone: ${tone}

Return JSON: { "subject": "...", "bodyHtml": "..." }`,
      },
    ],
  })

  const raw = completion.choices[0].message.content ?? '{}'
  const parsed = JSON.parse(raw) as { subject?: string; bodyHtml?: string }

  return {
    subject: parsed.subject ?? `Invoice follow-up — ${amount}`,
    bodyHtml: parsed.bodyHtml ?? `<p>Dear ${invoice.client_name},</p><p>This is a reminder that your invoice of ${amount} is ${overdueLabel}.</p>`,
  }
}
