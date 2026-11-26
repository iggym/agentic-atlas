-- Canonical Schema for Agentic Standards Studio
create extension if not exists "pgcrypto";

-- 1. User Profiles
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  handle text unique not null check (handle ~ '^[a-z0-9][a-z0-9-]{0,63}$'),
  is_pro boolean default false not null,
  stripe_customer_id text,
  memory_write_token text default encode(gen_random_bytes(24), 'hex') not null,
  created_at timestamptz default now() not null
);

-- Public-safe projection of profiles (never exposes email, stripe_customer_id, or memory_write_token)
create or replace view public.public_profiles as
  select id, handle, is_pro, created_at
  from public.profiles;

grant select on public.public_profiles to anon, authenticated;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  base_handle text;
begin
  base_handle := regexp_replace(
    lower(split_part(coalesce(new.email, 'agent'), '@', 1)),
    '[^a-z0-9]',
    '',
    'g'
  );
  if base_handle = '' then
    base_handle := 'agent';
  end if;

  insert into public.profiles (id, email, handle)
  values (
    new.id,
    new.email,
    left(base_handle, 58) || '-' || substr(new.id::text, 1, 4)
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Skill & Standards Packs
create table if not exists public.skill_packs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  slug text not null check (slug ~ '^[a-z0-9][a-z0-9._-]{0,63}$'),
  file_type text check (file_type in ('agents_md', 'skill_md', 'llms_txt', 'memory_md')) not null,
  title text not null,
  description text default '',
  content text not null,
  sha256_hash text not null,
  permissions jsonb default '{"fs":"none","net":"none","shell":"none"}'::jsonb not null,
  audit_score integer default 100 not null,
  is_public boolean default true not null,
  remix_count integer default 0 not null,
  creator_stripe_link text default '',
  updated_at timestamptz default now() not null,
  unique(user_id, slug)
);

create index if not exists idx_skill_packs_public on public.skill_packs (is_public, remix_count desc);
create index if not exists idx_profiles_handle on public.profiles (handle);

-- 3. Atomic Remix Counter RPC
create or replace function public.increment_remix(pack_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.skill_packs
  set remix_count = remix_count + 1
  where id = pack_id and is_public = true;
end;
$$;

-- 4. Row-Level Security (RLS) & Column Privileges
alter table public.profiles enable row level security;
alter table public.skill_packs enable row level security;

-- Prevent authenticated users from self-upgrading is_pro or modifying billing/token fields
revoke update on public.profiles from authenticated;
grant update (handle) on public.profiles to authenticated;

drop policy if exists "Public profiles readable" on public.profiles;
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
  on public.profiles for select using (auth.uid() = id);

drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
  on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "Public packs readable by anyone and edge endpoints" on public.skill_packs;
create policy "Public packs readable by anyone and edge endpoints"
  on public.skill_packs for select using (is_public = true or auth.uid() = user_id);

drop policy if exists "Users insert own packs" on public.skill_packs;
create policy "Users insert own packs"
  on public.skill_packs for insert with check (auth.uid() = user_id);

drop policy if exists "Users update own packs" on public.skill_packs;
create policy "Users update own packs"
  on public.skill_packs for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "Users delete own packs" on public.skill_packs;
create policy "Users delete own packs"
  on public.skill_packs for delete using (auth.uid() = user_id);
