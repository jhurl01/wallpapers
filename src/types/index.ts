export type InvoiceStatus = 'upcoming' | 'overdue' | 'paid'

export interface Invoice {
  id: string
  user_id: string
  client_name: string
  client_email: string
  amount: number
  due_date: string        // ISO date string "YYYY-MM-DD"
  status: InvoiceStatus
  sent_offsets: number[]
  last_follow_up_sent_at: string | null
  created_at: string
}

export interface EmailCacheRow {
  invoice_id: string
  day_offset: number
  subject: string
  body_html: string
}

export interface GeneratedEmail {
  subject: string
  bodyHtml: string
}

export type UserPlan = 'free' | 'pro'

export interface UserProfile {
  id: string
  plan: UserPlan
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
}
