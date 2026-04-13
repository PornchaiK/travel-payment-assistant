create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact_channel_type text not null,
  contact_channel_value text not null,
  locale text not null,
  origin_country text not null,
  selected_partner text,
  selected_interest text not null,
  page_path text not null,
  planner_summary text not null,
  plan_snapshot jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.partner_clicks (
  id uuid primary key default gen_random_uuid(),
  partner_key text not null,
  locale text not null,
  page_path text not null,
  planner_context jsonb,
  source text,
  selected_interest text,
  created_at timestamptz not null default now()
);

create table if not exists public.planner_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  locale text not null,
  page_path text not null,
  planner_context jsonb,
  created_at timestamptz not null default now()
);
