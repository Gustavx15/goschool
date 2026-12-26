-- Jalankan SQL ini 1 kali di Supabase Dashboard -> SQL Editor -> New query
-- Aman dijalankan ulang (idempotent, tidak menghapus data yang sudah ada).

-- ============================================================
-- 1. TABEL PROGRES BELAJAR (user_progress)
-- ============================================================
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  progress_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint user_progress_size_limit check (octet_length(progress_json::text) <= 512000)
);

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

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.user_progress to authenticated;

drop policy if exists "Users can read own progress" on public.user_progress;
create policy "Users can read own progress"
  on public.user_progress for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own progress" on public.user_progress;
create policy "Users can insert own progress"
  on public.user_progress for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own progress" on public.user_progress;
create policy "Users can update own progress"
  on public.user_progress for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own progress" on public.user_progress;
create policy "Users can delete own progress"
  on public.user_progress for delete to authenticated
  using (auth.uid() = user_id);

-- ============================================================
-- 2. TABEL VERIFIKASI SERTIFIKAT (certificates)
-- ============================================================
create table if not exists public.certificates (
  cert_code text primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  track_id text not null,
  track_name text not null,
  holder_name text not null,
  issued_at timestamptz not null default now(),
  constraint cert_code_format check (cert_code ~ '^GS-[A-Z0-9]{1,3}-[0-9]{6}(-[A-Z0-9]{4})?$')
);

alter table public.certificates enable row level security;

grant select on table public.certificates to anon, authenticated;
grant insert, update on table public.certificates to authenticated;

drop policy if exists "Anyone can verify certificates" on public.certificates;
create policy "Anyone can verify certificates"
  on public.certificates for select to anon, authenticated
  using (true);

drop policy if exists "Users can register own certificates" on public.certificates;
create policy "Users can register own certificates"
  on public.certificates for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own certificates" on public.certificates;
create policy "Users can update own certificates"
  on public.certificates for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ============================================================
-- 3. BUCKET STORAGE FOTO PROFIL (avatars)
-- ============================================================
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

drop policy if exists "Avatar public read" on storage.objects;
create policy "Avatar public read"
  on storage.objects for select
  using (bucket_id = 'avatars');

drop policy if exists "Avatar owner upload" on storage.objects;
create policy "Avatar owner upload"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);

drop policy if exists "Avatar owner update" on storage.objects;
create policy "Avatar owner update"
  on storage.objects for update to authenticated
  using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);

drop policy if exists "Avatar owner delete" on storage.objects;
create policy "Avatar owner delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);
