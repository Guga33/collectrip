-- Run after cities.sql. Each profile carries a summary of that person's collection (cities, place names, dates),
-- so friends can see all of it, not only the city they have open. Written by the app on every sync.
alter table public.profiles add column if not exists col jsonb;
