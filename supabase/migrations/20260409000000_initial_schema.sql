-- Sous initial schema: profiles, taste, pantry, sessions, recipes (RLS per user)

begin;

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------
create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  onboarding_completed_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = user_id);

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = user_id);

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- taste_profiles (single row per user, JSON preferences)
-- ---------------------------------------------------------------------------
create table public.taste_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  preferences jsonb not null default '{}'::jsonb,
  allergies text[] not null default '{}',
  updated_at timestamptz not null default now()
);

alter table public.taste_profiles enable row level security;

create policy "taste_select_own"
  on public.taste_profiles for select
  using (auth.uid() = user_id);

create policy "taste_insert_own"
  on public.taste_profiles for insert
  with check (auth.uid() = user_id);

create policy "taste_update_own"
  on public.taste_profiles for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- pantry_items
-- ---------------------------------------------------------------------------
create table public.pantry_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  location text check (location is null or location in ('pantry', 'fridge', 'freezer')),
  quantity text,
  created_at timestamptz not null default now()
);

create index pantry_items_user_id_idx on public.pantry_items (user_id);

alter table public.pantry_items enable row level security;

create policy "pantry_select_own"
  on public.pantry_items for select
  using (auth.uid() = user_id);

create policy "pantry_insert_own"
  on public.pantry_items for insert
  with check (auth.uid() = user_id);

create policy "pantry_update_own"
  on public.pantry_items for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "pantry_delete_own"
  on public.pantry_items for delete
  using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- taste_snapshots (history)
-- ---------------------------------------------------------------------------
create table public.taste_snapshots (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  profile jsonb not null,
  source text not null check (source in ('feedback_session', 'manual')),
  created_at timestamptz not null default now()
);

create index taste_snapshots_user_id_idx on public.taste_snapshots (user_id);

alter table public.taste_snapshots enable row level security;

create policy "snapshots_select_own"
  on public.taste_snapshots for select
  using (auth.uid() = user_id);

create policy "snapshots_insert_own"
  on public.taste_snapshots for insert
  with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- feedback_events
-- ---------------------------------------------------------------------------
create table public.feedback_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  recipe_ref jsonb,
  step_index int,
  tags text[] not null default '{}',
  free_text text,
  sentiment text,
  created_at timestamptz not null default now()
);

create index feedback_events_user_id_idx on public.feedback_events (user_id);

alter table public.feedback_events enable row level security;

create policy "feedback_select_own"
  on public.feedback_events for select
  using (auth.uid() = user_id);

create policy "feedback_insert_own"
  on public.feedback_events for insert
  with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- completed_cook_sessions
-- ---------------------------------------------------------------------------
create table public.completed_cook_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  recipe_ref jsonb not null,
  feedback_id uuid references public.feedback_events (id) on delete set null,
  taste_snapshot_id uuid references public.taste_snapshots (id) on delete set null,
  completed_at timestamptz not null default now()
);

create index cook_sessions_user_id_idx on public.completed_cook_sessions (user_id);

alter table public.completed_cook_sessions enable row level security;

create policy "cook_sessions_select_own"
  on public.completed_cook_sessions for select
  using (auth.uid() = user_id);

create policy "cook_sessions_insert_own"
  on public.completed_cook_sessions for insert
  with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- user_recipes (authored)
-- ---------------------------------------------------------------------------
create table public.user_recipes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  ingredient_lines jsonb not null default '[]'::jsonb,
  steps jsonb not null default '[]'::jsonb,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index user_recipes_user_id_idx on public.user_recipes (user_id);

alter table public.user_recipes enable row level security;

create policy "user_recipes_select_own"
  on public.user_recipes for select
  using (auth.uid() = user_id);

create policy "user_recipes_insert_own"
  on public.user_recipes for insert
  with check (auth.uid() = user_id);

create policy "user_recipes_update_own"
  on public.user_recipes for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "user_recipes_delete_own"
  on public.user_recipes for delete
  using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- saved_recipe_versions
-- ---------------------------------------------------------------------------
create table public.saved_recipe_versions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  base_ref jsonb,
  ingredient_lines jsonb not null default '[]'::jsonb,
  steps jsonb not null default '[]'::jsonb,
  modification_notes text,
  parent_version_id uuid references public.saved_recipe_versions (id) on delete set null,
  saved_at timestamptz not null default now()
);

create index saved_versions_user_id_idx on public.saved_recipe_versions (user_id);

alter table public.saved_recipe_versions enable row level security;

create policy "saved_versions_select_own"
  on public.saved_recipe_versions for select
  using (auth.uid() = user_id);

create policy "saved_versions_insert_own"
  on public.saved_recipe_versions for insert
  with check (auth.uid() = user_id);

create policy "saved_versions_update_own"
  on public.saved_recipe_versions for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "saved_versions_delete_own"
  on public.saved_recipe_versions for delete
  using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- signup: profile + default taste row
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user ()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id)
  values (new.id);
  insert into public.taste_profiles (user_id, preferences)
  values (
    new.id,
    jsonb_build_object(
      'heat', 3,
      'sweetness', 3,
      'acidity', 3,
      'richness', 3,
      'herbForward', 3
    )
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user ();

commit;
