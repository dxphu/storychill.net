-- Stories & chapters for manga/novel reader (Supabase / PostgreSQL)

create extension if not exists "pgcrypto";

-- Stories
create table if not exists public.stories (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  image_url text,
  description text,
  status text not null default 'ongoing' check (status in ('ongoing', 'completed')),
  author text,
  updated_at timestamptz not null default now()
);

create index if not exists stories_updated_at_idx on public.stories (updated_at desc);

-- Chapters
create table if not exists public.chapters (
  id uuid primary key default gen_random_uuid(),
  story_id uuid not null references public.stories (id) on delete cascade,
  chapter_number double precision not null,
  title text,
  content text,
  images_url text[] default '{}',
  created_at timestamptz not null default now(),
  unique (story_id, chapter_number)
);

create index if not exists chapters_story_id_idx on public.chapters (story_id);
create index if not exists chapters_story_chapter_idx on public.chapters (story_id, chapter_number);

-- Keep story.updated_at in sync when chapters change
create or replace function public.touch_story_updated_at()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'DELETE' then
    update public.stories set updated_at = now() where id = old.story_id;
    return old;
  else
    update public.stories set updated_at = now() where id = new.story_id;
    return new;
  end if;
end;
$$;

drop trigger if exists chapters_touch_story on public.chapters;
create trigger chapters_touch_story
after insert or update or delete on public.chapters
for each row execute function public.touch_story_updated_at();

-- Row Level Security (adjust policies for your needs)
alter table public.stories enable row level security;
alter table public.chapters enable row level security;

-- Public read (anon key) for the marketing site
create policy "stories_select_public"
  on public.stories for select
  to anon, authenticated
  using (true);

create policy "chapters_select_public"
  on public.chapters for select
  to anon, authenticated
  using (true);

-- Writes: use service_role from server-only admin routes, or disable these and use Dashboard
-- For admin via Next.js server with service role, add policies for service_role only (bypasses RLS)
-- or use the Supabase Dashboard with elevated credentials.

comment on table public.stories is 'Manga/novel series metadata';
comment on table public.chapters is 'Per-chapter text and/or image URLs';
