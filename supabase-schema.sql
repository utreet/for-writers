-- Supabase 대시보드의 SQL Editor에서 전체 내용을 실행하세요.
create table if not exists public.novel_workspaces (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.novel_workspaces enable row level security;

drop policy if exists "Users can read their own workspace" on public.novel_workspaces;
create policy "Users can read their own workspace"
  on public.novel_workspaces for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own workspace" on public.novel_workspaces;
create policy "Users can insert their own workspace"
  on public.novel_workspaces for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own workspace" on public.novel_workspaces;
create policy "Users can update their own workspace"
  on public.novel_workspaces for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
