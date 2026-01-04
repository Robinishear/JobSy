<!-- number 1` -->

🥰.table name,  passenger 
SQL code 🥰

CREATE TABLE IF NOT EXISTS passenger (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    passport TEXT,
    nid TEXT NOT NULL,
    dob DATE NOT NULL,
    home_town TEXT NOT NULL,
    reference TEXT,
    image_url TEXT,
    passport_url TEXT,
    nid_url TEXT,
    others_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE passenger ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all access" ON passenger;
CREATE POLICY "Allow all access" ON passenger FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Upload" ON storage.objects;
CREATE POLICY "Public Upload" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'avatars');

DROP POLICY IF EXISTS "Public Select" ON storage.objects;
CREATE POLICY "Public Select" ON storage.objects FOR SELECT USING (bucket_id = 'avatars');

DROP POLICY IF EXISTS "Public Update" ON storage.objects;
CREATE POLICY "Public Update" ON storage.objects FOR UPDATE USING (bucket_id = 'avatars');

DROP POLICY IF EXISTS "Public Delete" ON storage.objects;
CREATE POLICY "Public Delete" ON storage.objects FOR DELETE USING (bucket_id = 'avatars');





<!-- 2 number --> 

🥰
table name,  passengers
SQL code 
🥰


CREATE TABLE IF NOT EXISTS passengers (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    passport TEXT,
    nid TEXT NOT NULL,
    dob DATE NOT NULL,
    home_town TEXT NOT NULL,
    reference TEXT,
    image_url TEXT,
    passport_url TEXT,
    nid_url TEXT,
    others_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE passenger ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all access" ON passenger;
CREATE POLICY "Allow all access" ON passenger FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public Upload" ON storage.objects;
CREATE POLICY "Public Upload" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'avatars');

DROP POLICY IF EXISTS "Public Select" ON storage.objects;
CREATE POLICY "Public Select" ON storage.objects FOR SELECT USING (bucket_id = 'avatars');

DROP POLICY IF EXISTS "Public Update" ON storage.objects;
CREATE POLICY "Public Update" ON storage.objects FOR UPDATE USING (bucket_id = 'avatars');

DROP POLICY IF EXISTS "Public Delete" ON storage.objects;
CREATE POLICY "Public Delete" ON storage.objects FOR DELETE USING (bucket_id = 'avatars');








<!-- 3 number  -->

🥰
 table name, websites 
 SQL code
🥰


 create table websites (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  link text not null
);







<!-- 4 number -->

🥰
table name,  transactions 
 SQL code 
🥰


 create table transactions (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  full_name text not null,
  passport text not null,
  type text not null, 
  amount numeric not null,
  via text not null, 
  source text,
  date date not null
);

alter table transactions enable row level security;

create policy "Allow public read" on transactions for select using (true);
create policy "Allow public insert" on transactions for insert with check (true);
create policy "Allow public update" on transactions for update using (true);
create policy "Allow public delete" on transactions for delete using (true);
