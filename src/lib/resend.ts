import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

interface SendEmailParams {
  to: string
  subject: string
  bodyHtml: string
}

export async function sendEmail({ to, subject, bodyHtml }: SendEmailParams): Promise<void> {
  const from = process.env.RESEND_FROM_EMAIL ?? 'invoices@yourdomain.com'

  await resend.emails.send({
    from,
    to,
    subject,
    html: bodyHtml,
  })
}
