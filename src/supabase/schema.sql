-- SitePulse Database Schema

create table if not exists st_sites (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  url text not null,
  name text not null,
  monitoring_enabled boolean default false,
  last_audit_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists st_audits (
  id uuid default gen_random_uuid() primary key,
  site_id uuid references st_sites(id) on delete cascade not null,
  url text not null,
  overall_score integer not null,
  performance_score integer not null,
  seo_score integer not null,
  accessibility_score integer not null,
  best_practices_score integer not null,
  first_contentful_paint integer,
  largest_contentful_paint integer,
  total_blocking_time integer,
  cumulative_layout_shift real,
  speed_index integer,
  ai_summary text,
  ai_recommendations jsonb default '[]',
  device text check (device in ('mobile', 'desktop')) default 'mobile',
  created_at timestamptz default now()
);

create table if not exists st_competitors (
  id uuid default gen_random_uuid() primary key,
  site_id uuid references st_sites(id) on delete cascade not null,
  url text not null,
  name text not null,
  last_audit_id uuid references st_audits(id) on delete set null,
  created_at timestamptz default now()
);

-- RLS
alter table st_sites enable row level security;
alter table st_audits enable row level security;
alter table st_competitors enable row level security;

-- Sites: owner manages, anyone can create (for free audits)
create policy "Users manage their sites" on st_sites for all using (auth.uid() = user_id);
create policy "Anyone can create sites for free audit" on st_sites for insert with check (true);

-- Audits: readable by site owner, insertable by anyone (for free audits)
create policy "Site owners read audits" on st_audits
  for select using (site_id in (select id from st_sites where user_id = auth.uid()));
create policy "Anyone can create audits" on st_audits for insert with check (true);

-- Competitors: site owner only
create policy "Site owners manage competitors" on st_competitors
  for all using (site_id in (select id from st_sites where user_id = auth.uid()));

-- Indexes
create index if not exists idx_st_sites_user_id on st_sites(user_id);
create index if not exists idx_st_audits_site_id on st_audits(site_id);
create index if not exists idx_st_audits_created_at on st_audits(created_at);
create index if not exists idx_st_competitors_site_id on st_competitors(site_id);
