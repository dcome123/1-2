-- Supabase 대시보드 > SQL Editor 에 붙여 넣고 Run 하세요.

-- 1) 학습 일지 테이블
create table if not exists public.logs (
  id          bigint generated always as identity primary key,
  title       text        not null check (char_length(title) between 1 and 100),
  content     text        not null check (char_length(content) >= 1),
  category    text        not null default '기타',
  user_id     uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now()
);

-- 2) 행 단위 보안(RLS): 읽기는 누구나, 쓰기·수정·삭제는 로그인한 본인만
alter table public.logs enable row level security;

drop policy if exists "logs_select_all"   on public.logs;
drop policy if exists "logs_insert_own"   on public.logs;
drop policy if exists "logs_update_own"   on public.logs;
drop policy if exists "logs_delete_own"   on public.logs;

create policy "logs_select_all" on public.logs
  for select using (true);

create policy "logs_insert_own" on public.logs
  for insert to authenticated
  with check (auth.uid() = user_id);

create policy "logs_update_own" on public.logs
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "logs_delete_own" on public.logs
  for delete to authenticated
  using (auth.uid() = user_id);
