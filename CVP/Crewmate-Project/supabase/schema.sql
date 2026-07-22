create extension if not exists "pgcrypto";

create table if not exists public.crew_members (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 36),
  role text not null,
  specialty text not null,
  temperament text not null,
  suit_color text not null,
  speed integer not null check (speed between 1 and 10),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.crew_members enable row level security;

create policy "Public coursework read access"
on public.crew_members for select
to anon
using (true);

create policy "Public coursework insert access"
on public.crew_members for insert
to anon
with check (true);

create policy "Public coursework update access"
on public.crew_members for update
to anon
using (true)
with check (true);

create policy "Public coursework delete access"
on public.crew_members for delete
to anon
using (true);
