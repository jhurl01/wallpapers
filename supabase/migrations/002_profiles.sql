-- ============================================================
-- Profiles
-- Stores plan tier and Stripe billing identifiers per user.
-- ============================================================
create table public.profiles (
  id                     uuid primary key references auth.users(id) on delete cascade,
  plan                   text not null default 'free'
                           check (plan in ('free', 'pro')),
  stripe_customer_id     text,
  stripe_subscription_id text,
  updated_at             timestamptz not null default now()
);

-- Row Level Security — users can only read/update their own profile.
alter table public.profiles enable row level security;

create policy "profiles: owner select"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles: owner update"
  on public.profiles for update
  using (auth.uid() = id);

-- No INSERT policy for RLS: the trigger runs as security definer (elevated)
-- and the webhook handler uses the service role admin client (bypasses RLS).

-- Trigger: auto-create a profile row when a new user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id)
  values (new.id)
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Backfill: create profile rows for users who already exist.
-- ON CONFLICT DO NOTHING makes this safe to run multiple times.
insert into public.profiles (id)
select id from auth.users
on conflict (id) do nothing;
