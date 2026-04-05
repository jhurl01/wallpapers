-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- Invoices
-- ============================================================
create table public.invoices (
  id                     uuid primary key default uuid_generate_v4(),
  user_id                uuid not null references auth.users(id) on delete cascade,
  client_name            text not null,
  client_email           text not null,
  amount                 numeric(12, 2) not null check (amount > 0),
  due_date               date not null,
  status                 text not null default 'upcoming'
                           check (status in ('upcoming', 'overdue', 'paid')),
  -- Tracks which follow-up offsets (0, 3, 7 days) have already been sent.
  -- Prevents double-sends if the cron fires more than once per day.
  sent_offsets           integer[] not null default '{}',
  last_follow_up_sent_at timestamptz,
  created_at             timestamptz not null default now()
);

-- Row Level Security — users can only access their own invoices
alter table public.invoices enable row level security;

create policy "invoices: owner select"
  on public.invoices for select
  using (auth.uid() = user_id);

create policy "invoices: owner insert"
  on public.invoices for insert
  with check (auth.uid() = user_id);

create policy "invoices: owner update"
  on public.invoices for update
  using (auth.uid() = user_id);

create policy "invoices: owner delete"
  on public.invoices for delete
  using (auth.uid() = user_id);

-- Index for cron job: query non-paid invoices by due date efficiently
create index idx_invoices_status_due
  on public.invoices(status, due_date)
  where status != 'paid';

-- ============================================================
-- AI Email Cache
-- Stores AI-generated email content keyed by (invoice_id, day_offset).
-- Avoids calling OpenAI more than once per follow-up type per invoice.
-- ============================================================
create table public.email_cache (
  id         uuid primary key default uuid_generate_v4(),
  invoice_id uuid not null references public.invoices(id) on delete cascade,
  day_offset integer not null,  -- 0, 3, or 7
  subject    text not null,
  body_html  text not null,
  created_at timestamptz not null default now(),
  unique (invoice_id, day_offset)
);
