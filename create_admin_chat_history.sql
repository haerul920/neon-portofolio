create table if not exists admin_chat_history (
  id uuid default gen_random_uuid() primary key,
  role text not null check (role in ('user', 'model')),
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Add RLS policies
alter table admin_chat_history enable row level security;

create policy "Allow full access to authenticated users"
  on admin_chat_history
  for all
  to authenticated
  using (true)
  with check (true);
