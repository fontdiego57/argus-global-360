-- Argus Global 360 · Archivo por fecha del hecho y selección anual
alter table public.articles add column if not exists event_date timestamptz;
alter table public.articles add column if not exists highlight_year int;
update public.articles set event_date = coalesce((data->>'eventDate')::timestamptz, published_at) where event_date is null;
create index if not exists articles_event_date_idx on public.articles (event_date desc);
create index if not exists articles_highlight_year_idx on public.articles (highlight_year) where highlight_year is not null;
