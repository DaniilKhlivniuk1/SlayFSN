create table if not exists public.votes (
  user_id text not null,
  nomination text not null,
  candidate text not null,
  created_at timestamptz default now(),
  primary key (user_id, nomination)
);
alter table public.votes enable row level security;
create policy "votes all" on public.votes for all using (true) with check (true);
grant all on public.votes to anon, authenticated;
