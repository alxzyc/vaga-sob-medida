-- Foundation only. Profile facts are introduced after the M0 isolation gate passes.
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  timezone text not null default 'America/Sao_Paulo',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id)
);
create table public.user_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  profile_id uuid not null,
  theme text not null default 'system' check (theme in ('system', 'light', 'dark')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, user_id),
  foreign key (profile_id, user_id) references public.profiles(id, user_id) on delete cascade
);
create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
create trigger profiles_updated before update on public.profiles for each row execute function public.touch_updated_at();
create trigger settings_updated before update on public.user_settings for each row execute function public.touch_updated_at();
alter table public.profiles enable row level security;
alter table public.user_settings enable row level security;
create policy profiles_select on public.profiles for select to authenticated using (user_id = (select auth.uid()));
create policy profiles_insert on public.profiles for insert to authenticated with check (user_id = (select auth.uid()));
create policy profiles_update on public.profiles for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy profiles_delete on public.profiles for delete to authenticated using (user_id = (select auth.uid()));
create policy settings_select on public.user_settings for select to authenticated using (user_id = (select auth.uid()));
create policy settings_insert on public.user_settings for insert to authenticated with check (user_id = (select auth.uid()));
create policy settings_update on public.user_settings for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy settings_delete on public.user_settings for delete to authenticated using (user_id = (select auth.uid()));
revoke all on public.profiles, public.user_settings from anon;
grant select, insert, update, delete on public.profiles, public.user_settings to authenticated;
create function public.initialize_identity() returns trigger
language plpgsql security definer set search_path = '' as $$
declare profile_id uuid;
begin
  -- This function is trigger-only: NEW comes from the inserted auth.users row.
  insert into public.profiles(user_id) values (new.id) returning id into profile_id;
  insert into public.user_settings(user_id, profile_id) values (new.id, profile_id);
  return new;
end;
$$;
revoke all on function public.initialize_identity() from public, anon, authenticated;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.initialize_identity();
