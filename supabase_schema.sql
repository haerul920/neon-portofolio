-- Enable Row Level Security on all tables
-- This is a best practice to ensure data security

-- 1. POSTS (Blog)
create table if not exists posts (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  title text not null,
  excerpt text,
  content text,
  image text,
  date text,
  author text,
  category text,
  color text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table posts enable row level security;

create policy "Public can view posts"
  on posts for select
  using ( true );

create policy "Authenticated users can insert posts"
  on posts for insert
  with check ( auth.role() = 'authenticated' );

create policy "Authenticated users can update posts"
  on posts for update
  using ( auth.role() = 'authenticated' );

create policy "Authenticated users can delete posts"
  on posts for delete
  using ( auth.role() = 'authenticated' );


-- 2. PROJECTS
create table if not exists projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  image text,
  tags text[],
  link text,
  source_code text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table projects enable row level security;

create policy "Public can view projects"
  on projects for select
  using ( true );

create policy "Authenticated users can insert projects"
  on projects for insert
  with check ( auth.role() = 'authenticated' );

create policy "Authenticated users can update projects"
  on projects for update
  using ( auth.role() = 'authenticated' );

create policy "Authenticated users can delete projects"
  on projects for delete
  using ( auth.role() = 'authenticated' );


-- 3. ACHIEVEMENTS
create table if not exists achievements (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  organization text,
  description text,
  date text,
  icon text,
  image text,
  file text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table achievements enable row level security;

create policy "Public can view achievements"
  on achievements for select
  using ( true );

create policy "Authenticated users can insert achievements"
  on achievements for insert
  with check ( auth.role() = 'authenticated' );

create policy "Authenticated users can update achievements"
  on achievements for update
  using ( auth.role() = 'authenticated' );

create policy "Authenticated users can delete achievements"
  on achievements for delete
  using ( auth.role() = 'authenticated' );


-- 4. SUBSCRIBERS
create table if not exists subscribers (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table subscribers enable row level security;

-- Allow public to subscribe (insert)
create policy "Public can subscribe"
  on subscribers for insert
  with check ( true );

-- Only authenticated users (admin) can view subscribers
create policy "Authenticated users can view subscribers"
  on subscribers for select
  using ( auth.role() = 'authenticated' );


-- 5. SITE VISITS
create table if not exists site_visits (
  id uuid default gen_random_uuid() primary key,
  ip_hash text,
  user_agent text,
  path text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table site_visits enable row level security;

-- Allow public to record visits (insert)
create policy "Public can record visits"
  on site_visits for insert
  with check ( true );

-- Only authenticated users (admin) can view visits
create policy "Authenticated users can view visits"
  on site_visits for select
  using ( auth.role() = 'authenticated' );


-- 6. STORAGE BUCKET
insert into storage.buckets (id, name, public)
values ('uploads', 'uploads', true)
on conflict (id) do nothing;

-- Storage Policies
drop policy if exists "Public Access" on storage.objects;
drop policy if exists "Authenticated Uploads" on storage.objects;
drop policy if exists "Authenticated Updates" on storage.objects;
drop policy if exists "Authenticated Deletes" on storage.objects;

create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'uploads' );

create policy "Authenticated Uploads"
  on storage.objects for insert
  with check ( bucket_id = 'uploads' and auth.role() = 'authenticated' );

create policy "Authenticated Updates"
  on storage.objects for update
  with check ( bucket_id = 'uploads' and auth.role() = 'authenticated' );

create policy "Authenticated Deletes"
  on storage.objects for delete
  using ( bucket_id = 'uploads' and auth.role() = 'authenticated' );
