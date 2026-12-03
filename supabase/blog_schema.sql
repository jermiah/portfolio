create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users(id) on delete restrict,
  title text not null check (char_length(title) between 1 and 180),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  excerpt text not null default '' check (char_length(excerpt) <= 320),
  category text not null default 'Field note' check (char_length(category) between 1 and 60),
  read_minutes integer not null default 5 check (read_minutes between 1 and 60),
  body text not null check (char_length(body) > 0),
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint published_posts_have_a_date check (status = 'draft' or published_at is not null)
);

alter table public.blog_posts enable row level security;
revoke all on table public.blog_posts from anon, authenticated;
grant select on table public.blog_posts to anon;
grant select, insert, update on table public.blog_posts to authenticated;

create policy "Public can read published posts" on public.blog_posts for select to anon using (status = 'published' and published_at <= now());
create policy "Owner can read all posts" on public.blog_posts for select to authenticated using ((select auth.jwt()->>'email') = 'jermiah.jerome96@gmail.com');
create policy "Owner can create posts" on public.blog_posts for insert to authenticated with check ((select auth.jwt()->>'email') = 'jermiah.jerome96@gmail.com' and (select auth.uid()) = author_id);
create policy "Owner can update own posts" on public.blog_posts for update to authenticated using ((select auth.jwt()->>'email') = 'jermiah.jerome96@gmail.com' and (select auth.uid()) = author_id) with check ((select auth.jwt()->>'email') = 'jermiah.jerome96@gmail.com' and (select auth.uid()) = author_id);
