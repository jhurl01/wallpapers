# InvoiceFollowup

A lean SaaS MVP that helps freelancers automatically follow up on unpaid invoices.

## Features

- **Invoice management** — create invoices with client name, email, amount, and due date
- **Automatic follow-ups** — emails sent at due date, +3 days, +7 days (AI-generated, cron-driven)
- **Mark as paid** — stops all future follow-ups instantly
- **Clean dashboard** — see all invoices at a glance with status badges

## Tech Stack

| Layer    | Choice           |
|----------|-----------------|
| Frontend | Next.js 14 (App Router) + Tailwind CSS |
| Backend  | Next.js API Routes |
| Database | Supabase (PostgreSQL) |
| Auth     | Supabase Auth |
| Email    | Resend |
| AI       | OpenAI gpt-4o-mini |

## Setup

### 1. Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project
- A [Resend](https://resend.com) account
- An [OpenAI](https://platform.openai.com) API key

### 2. Clone and install

```bash
git clone <repo-url>
cd invoice-followup
npm install
```

### 3. Environment variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-only) |
| `RESEND_API_KEY` | Resend API key |
| `RESEND_FROM_EMAIL` | Verified sender address in Resend |
| `OPENAI_API_KEY` | OpenAI API key |
| `CRON_SECRET` | Random secret to secure the cron endpoint |
| `NEXT_PUBLIC_APP_URL` | Your deployed app URL |

Generate a cron secret:
```bash
openssl rand -hex 32
```

### 4. Database setup

Run the migration in your Supabase project's SQL editor:

```bash
# Paste the contents of supabase/migrations/001_initial.sql
# into the Supabase dashboard → SQL Editor → Run
```

### 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 6. Test the cron job manually

```bash
curl -X POST http://localhost:3000/api/cron/follow-up \
  -H "Authorization: Bearer YOUR_CRON_SECRET"
```

Response:
```json
{ "processed": 5, "sent": 2, "errors": [] }
```

## Deployment (Vercel)

1. Push to GitHub and import the repo in Vercel
2. Add all environment variables in Vercel dashboard → Settings → Environment Variables
3. The `vercel.json` cron config automatically schedules the follow-up job at **09:00 UTC daily**
4. Vercel passes the `CRON_SECRET` automatically as an `Authorization` header

## Follow-up Logic

For each unpaid invoice, emails are sent at:

| Day | Tone | Trigger |
|-----|------|---------|
| Due date (day 0) | Friendly | `daysSinceDue == 0` |
| Day +3 | Firm | `daysSinceDue == 3` |
| Day +7 | Urgent | `daysSinceDue == 7` |

- **Deduplication**: `sent_offsets[]` column tracks which emails were sent — the cron can fire multiple times safely
- **AI caching**: Generated emails are stored in `email_cache` table; OpenAI is only called once per (invoice, offset) pair
- **Status auto-update**: Invoices with `status = 'upcoming'` and `due_date < today` are automatically set to `overdue` when the cron runs

## Project Structure

```
src/
├── app/
│   ├── (auth)/login/       # Login page
│   ├── (auth)/register/    # Register page
│   ├── dashboard/          # Invoice dashboard
│   ├── dashboard/new/      # Create invoice form
│   └── api/
│       ├── invoices/       # GET, POST invoices
│       ├── invoices/[id]/  # PATCH (mark paid), DELETE
│       └── cron/follow-up/ # Cron job handler
├── components/             # React components
├── lib/
│   ├── supabase/           # Supabase clients (server + browser)
│   ├── openai.ts           # AI email generation
│   ├── ai-cache.ts         # Cache layer for AI content
│   ├── resend.ts           # Email sending
│   └── follow-up.ts        # Core cron job logic
└── types/                  # TypeScript types
```
