-- Jalankan SQL ini 1 kali di Supabase Dashboard -> SQL Editor -> New query

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  progress_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint user_progress_size_limit check (octet_length(progress_json::text) <= 512000)
);

-- Jika tabel sudah ada sebelumnya, tambahkan batas ukuran JSON (500 KB) secara aman:
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'user_progress_size_limit'
  ) then
    alter table public.user_progress
      add constraint user_progress_size_limit
      check (octet_length(progress_json::text) <= 512000);
  end if;
end $$;

alter table public.user_progress enable row level security;

drop policy if exists "Users can read own progress" on public.user_progress;
create policy "Users can read own progress"
  on public.user_progress
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own progress" on public.user_progress;
create policy "Users can insert own progress"
  on public.user_progress
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own progress" on public.user_progress;
create policy "Users can update own progress"
  on public.user_progress
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own progress" on public.user_progress;
create policy "Users can delete own progress"
  on public.user_progress
  for delete
  using (auth.uid() = user_id);

-- Opsional (FIT-3): Bucket Supabase Storage untuk foto profil agar lebih ringan dari base64
-- insert into storage.buckets (id, name, public)
-- values ('avatars', 'avatars', true)
-- on conflict (id) do nothing;
--
-- create policy "Avatar public read" on storage.objects
--   for select using (bucket_id = 'avatars');
-- create policy "Avatar owner upload" on storage.objects
--   for insert with check (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);
-- create policy "Avatar owner update" on storage.objects
--   for update using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);
