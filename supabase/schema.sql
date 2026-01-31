-- Create tables
create table public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  created_at timestamptz default now()
);

create table public.subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  stripe_customer_id text,
  stripe_subscription_id text,
  plan text check (plan in ('free', 'pro', 'premium')) default 'free',
  status text check (status in ('active', 'trialing', 'canceled', 'past_due', 'incomplete', 'incomplete_expired', 'unpaid', 'paused')) default 'active',
  current_period_end timestamptz,
  created_at timestamptz default now()
);

create table public.usage_events (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  event_type text,
  created_at timestamptz default now(),
  meta jsonb
);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.usage_events enable row level security;

-- Policies
create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Users can view own subscription" on public.subscriptions
  for select using (auth.uid() = user_id);

create policy "Users can view own usage" on public.usage_events
  for select using (auth.uid() = user_id);

create policy "Users can insert own usage" on public.usage_events
  for insert with check (auth.uid() = user_id);

-- Functions
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

-- Trigger
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
