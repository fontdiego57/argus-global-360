-- =====================================================================
-- Argus Global 360 · Esquema inicial (Supabase / PostgreSQL 15+)
-- Ejecutar en: Supabase → SQL Editor, o `supabase db push`.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------- Perfiles y roles ----------
create type public.app_role as enum ('admin', 'editor', 'reportero', 'colaborador');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text not null default '',
  role public.app_role not null default 'colaborador',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Crea un perfil automáticamente al registrar un usuario en Supabase Auth.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.app_current_role() returns public.app_role
language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid() and active
$$;

-- ---------- Artículos ----------
create table public.articles (
  id text primary key,
  slug text not null unique,
  status text not null check (status in ('detectada','investigacion','redaccion','verificacion','produccion','pendiente','aprobada','programada','publicada')),
  kind text not null default 'noticia',
  category text not null,
  regions text[] not null default '{}',
  countries text[] not null default '{}',
  title text not null,
  subtitle text not null default '',
  breaking boolean not null default false,
  featured boolean not null default false,
  is_demo boolean not null default false,
  ai_generated boolean not null default false,
  views bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  scheduled_at timestamptz,
  data jsonb not null,
  search tsvector generated always as (
    setweight(to_tsvector('spanish', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('spanish', coalesce(subtitle, '')), 'B') ||
    setweight(to_tsvector('spanish', coalesce(data->>'body', '')), 'C')
  ) stored
);
create index articles_status_pub_idx on public.articles (status, published_at desc);
create index articles_category_idx on public.articles (category);
create index articles_regions_idx on public.articles using gin (regions);
create index articles_countries_idx on public.articles using gin (countries);
create index articles_search_idx on public.articles using gin (search);

-- Historial de modificaciones (inmutable)
create table public.revisions (
  id text primary key,
  article_id text not null references public.articles(id) on delete cascade,
  created_at timestamptz not null default now(),
  data jsonb not null
);
create index revisions_article_idx on public.revisions (article_id, created_at desc);

-- Lecturas por día (analítica propia, sin datos personales)
create table public.article_views_daily (
  article_id text not null references public.articles(id) on delete cascade,
  day date not null,
  count bigint not null default 0,
  primary key (article_id, day)
);

create or replace function public.increment_article_views(p_article_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  update public.articles set views = views + 1 where id = p_article_id;
  insert into public.article_views_daily (article_id, day, count) values (p_article_id, current_date, 1)
  on conflict (article_id, day) do update set count = article_views_daily.count + 1;
end $$;

create or replace function public.views_since(p_since date)
returns table (article_id text, views bigint)
language sql stable security definer set search_path = public as $$
  select article_id, sum(count)::bigint from public.article_views_daily
  where day >= p_since group by article_id order by 2 desc limit 50
$$;

-- ---------- Medios (con procedencia y licencia) ----------
create table public.media (
  id text primary key,
  created_at timestamptz not null default now(),
  license text not null,
  is_ai_generated boolean not null default false,
  data jsonb not null
);

-- ---------- Borradores de IA / automatización ----------
create table public.content_drafts (
  id text primary key,
  kind text not null,
  status text not null default 'pendiente' check (status in ('pendiente','aprobado','rechazado')),
  external_id text unique,
  article_id text references public.articles(id) on delete set null,
  created_at timestamptz not null default now(),
  data jsonb not null
);

-- ---------- Categorías, configuración, suscriptores ----------
create table public.categories (
  slug text primary key,
  name text not null,
  "group" text not null check ("group" in ('region','tema')),
  description text not null default '',
  "order" int not null default 0,
  active boolean not null default true
);

create table public.settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'
);

create table public.subscribers (
  id text primary key,
  email text not null unique,
  consent boolean not null default false,
  source text not null default 'web',
  created_at timestamptz not null default now()
);

-- =====================================================================
-- Seguridad a nivel de fila (RLS)
-- El servidor usa service_role (omite RLS) tras validar permisos en la
-- aplicación. Estas políticas protegen cualquier acceso directo con la
-- clave anónima o de usuarios autenticados.
-- =====================================================================
alter table public.profiles enable row level security;
alter table public.articles enable row level security;
alter table public.revisions enable row level security;
alter table public.article_views_daily enable row level security;
alter table public.media enable row level security;
alter table public.content_drafts enable row level security;
alter table public.categories enable row level security;
alter table public.settings enable row level security;
alter table public.subscribers enable row level security;

-- Público: solo notas publicadas (o programadas cuya hora ya pasó)
create policy "lectura publica de notas publicadas" on public.articles for select
  using (status = 'publicada' or (status = 'programada' and scheduled_at <= now()));
-- Equipo editorial: lectura de todo
create policy "equipo lee todo" on public.articles for select to authenticated
  using (public.app_current_role() is not null);
create policy "editores escriben" on public.articles for all to authenticated
  using (public.app_current_role() in ('admin','editor'))
  with check (public.app_current_role() in ('admin','editor'));

create policy "equipo lee historial" on public.revisions for select to authenticated using (public.app_current_role() is not null);
create policy "equipo lee medios" on public.media for select to authenticated using (public.app_current_role() is not null);
create policy "editores aprueban borradores" on public.content_drafts for all to authenticated
  using (public.app_current_role() in ('admin','editor')) with check (public.app_current_role() in ('admin','editor'));
create policy "categorias publicas" on public.categories for select using (true);
create policy "configuracion publica" on public.settings for select using (true);
create policy "admin configura" on public.settings for all to authenticated
  using (public.app_current_role() = 'admin') with check (public.app_current_role() = 'admin');
create policy "perfil propio" on public.profiles for select to authenticated using (id = auth.uid() or public.app_current_role() = 'admin');
create policy "admin gestiona perfiles" on public.profiles for all to authenticated
  using (public.app_current_role() = 'admin') with check (public.app_current_role() = 'admin');
-- subscribers y article_views_daily: sin políticas => solo service_role.

-- =====================================================================
-- Storage: bucket público de lectura para imágenes/videos publicados.
-- La escritura solo ocurre desde el servidor con service_role.
-- =====================================================================
insert into storage.buckets (id, name, public) values ('media', 'media', true)
on conflict (id) do nothing;

-- =====================================================================
-- Categorías iniciales
-- =====================================================================
insert into public.categories (slug, name, "group", description, "order") values
 ('estados-unidos-canada','Estados Unidos y Canadá','region','Política, economía y seguridad en Norteamérica.',1),
 ('mexico','México','region','Actualidad nacional con contexto internacional.',2),
 ('america-latina','América Latina','region','Elecciones, economía y diplomacia en la región.',3),
 ('europa','Europa','region','Unión Europea, OTAN y política continental.',4),
 ('rusia-ucrania','Rusia y Ucrania','region','Guerra, negociación y consecuencias globales.',5),
 ('medio-oriente','Medio Oriente','region','Conflictos, energía y equilibrios regionales.',6),
 ('china-asia-pacifico','China y Asia-Pacífico','region','Competencia estratégica y cadenas de suministro.',7),
 ('africa','África','region','Seguridad, recursos y nuevas alianzas.',8),
 ('geopolitica','Geopolítica','tema','Poder, territorio y estrategia entre Estados.',10),
 ('politica-mexicana','Política mexicana','tema','Gobierno, Congreso, partidos e instituciones.',11),
 ('seguridad','Seguridad y crimen organizado','tema','Violencia, justicia y políticas de seguridad.',12),
 ('defensa','Defensa y conflictos','tema','Fuerzas armadas, guerras y control de armamento.',13),
 ('economia','Economía y mercados','tema','Macroeconomía, finanzas y mercados.',14),
 ('energia','Energía y recursos','tema','Petróleo, gas, minerales críticos y transición.',15),
 ('tecnologia','Tecnología e IA','tema','Inteligencia artificial, chips y ciberseguridad.',16),
 ('comercio','Comercio internacional','tema','Aranceles, T-MEC y cadenas de valor.',17),
 ('diplomacia','Diplomacia','tema','Relaciones exteriores y organismos multilaterales.',18),
 ('ultima-hora','Última hora','tema','Lo más reciente, en desarrollo.',19)
on conflict (slug) do nothing;

-- Para convertir a un usuario en administrador (tras crearlo en Auth):
-- update public.profiles set role = 'admin' where email = 'tu-correo@dominio.com';
