-- =====================================================================
--  Base de datos de la página de cursos (Supabase)
--  Cómo usarlo: Supabase → SQL Editor → New query → pega todo → Run.
--  Antes de correrlo, cambia TU_CORREO@gmail.com (casi al final) por el
--  correo con el que vas a entrar como administradora.
-- =====================================================================

-- ---------- Tablas ----------
create table if not exists public.admins (
  email text primary key
);

create table if not exists public.cursos (
  id      text primary key,
  nombre  text not null,
  gratis  boolean not null default false,
  incluye text[] not null default '{}'   -- cursos que este curso también abre
);

insert into public.cursos (id, nombre, gratis, incluye) values
  ('clase-muestra', 'Clase muestra',           false, '{}'),
  ('principiante',  'Excel + IA Principiante', false, '{}'),
  ('intermedio',    'Excel + IA Intermedio',   false, '{}'),
  ('asesoria',      'Asesoría personalizada',  false, '{}')
on conflict (id) do nothing;

create table if not exists public.alumnos (
  email  text primary key,
  nombre text,
  creado timestamptz not null default now(),
  ultimo timestamptz
);

create table if not exists public.inscripciones (
  email    text not null,
  curso_id text not null references public.cursos(id),
  creado   timestamptz not null default now(),
  primary key (email, curso_id)
);

create table if not exists public.videos (
  curso_id text not null references public.cursos(id),
  leccion  int  not null,
  url      text not null,
  primary key (curso_id, leccion)
);

create table if not exists public.progreso (
  email  text not null,
  clave  text not null,               -- "curso:numero de clase"
  creado timestamptz not null default now(),
  primary key (email, clave)
);

create table if not exists public.dudas (
  id         bigint generated always as identity primary key,
  curso_id   text not null references public.cursos(id),
  leccion    int  not null,
  email      text not null,
  nombre     text,
  pregunta   text not null check (char_length(pregunta) <= 1500),
  respuesta  text,
  respondida timestamptz,
  creado     timestamptz not null default now()
);

create table if not exists public.visitas (
  id     bigint generated always as identity primary key,
  ruta   text not null check (char_length(ruta) <= 120),
  email  text,
  creado timestamptz not null default now()
);
create index if not exists visitas_creado on public.visitas (creado);

-- ---------- Funciones de permisos ----------
create or replace function public.mi_email() returns text
language sql stable as $$
  select lower(coalesce(auth.jwt() ->> 'email', ''))
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where lower(email) = mi_email())
$$;

create or replace function public.tiene_acceso(c text) returns boolean
language sql stable security definer set search_path = public as $$
  select is_admin()
      or (mi_email() <> '' and exists (select 1 from cursos where id = c and gratis))
      or exists (
           select 1 from inscripciones i
           where lower(i.email) = mi_email()
             and (i.curso_id = c
                  or exists (select 1 from cursos k where k.id = i.curso_id and c = any (k.incluye)))
         )
$$;

-- ---------- Reglas de seguridad (RLS) ----------
alter table public.admins        enable row level security;  -- sin reglas: nadie la lee desde la página
alter table public.cursos        enable row level security;
alter table public.alumnos       enable row level security;
alter table public.inscripciones enable row level security;
alter table public.videos        enable row level security;
alter table public.progreso      enable row level security;
alter table public.dudas         enable row level security;
alter table public.visitas       enable row level security;

create policy "cursos visibles" on public.cursos for select using (true);

create policy "alumno ve su registro" on public.alumnos for select using (lower(email) = mi_email() or is_admin());
create policy "alumno crea su registro" on public.alumnos for insert to authenticated with check (lower(email) = mi_email());
create policy "alumno actualiza su registro" on public.alumnos for update to authenticated using (lower(email) = mi_email() or is_admin()) with check (lower(email) = mi_email() or is_admin());

create policy "ver mis inscripciones" on public.inscripciones for select using (lower(email) = mi_email() or is_admin());
create policy "admin da acceso" on public.inscripciones for insert to authenticated with check (is_admin());
create policy "admin cambia acceso" on public.inscripciones for update to authenticated using (is_admin()) with check (is_admin());
create policy "admin quita acceso" on public.inscripciones for delete to authenticated using (is_admin());

create policy "videos solo con acceso" on public.videos for select using (tiene_acceso(curso_id));
create policy "admin agrega videos" on public.videos for insert to authenticated with check (is_admin());
create policy "admin cambia videos" on public.videos for update to authenticated using (is_admin()) with check (is_admin());
create policy "admin borra videos" on public.videos for delete to authenticated using (is_admin());

create policy "ver mi progreso" on public.progreso for select using (lower(email) = mi_email() or is_admin());
create policy "marcar mi progreso" on public.progreso for insert to authenticated with check (lower(email) = mi_email());
create policy "actualizar mi progreso" on public.progreso for update to authenticated using (lower(email) = mi_email()) with check (lower(email) = mi_email());
create policy "desmarcar mi progreso" on public.progreso for delete to authenticated using (lower(email) = mi_email());

create policy "ver dudas del curso" on public.dudas for select using (tiene_acceso(curso_id));
create policy "preguntar en mis cursos" on public.dudas for insert to authenticated
  with check (lower(email) = mi_email() and tiene_acceso(curso_id) and respuesta is null);
create policy "admin responde" on public.dudas for update to authenticated using (is_admin()) with check (is_admin());
create policy "admin borra dudas" on public.dudas for delete to authenticated using (is_admin());

create policy "registrar visita" on public.visitas for insert to anon, authenticated
  with check (email is null or lower(email) = mi_email());
create policy "admin ve visitas" on public.visitas for select using (is_admin());

-- ---------- Permisos de la página ----------
-- Los proyectos nuevos de Supabase no los dan solos. Las reglas de arriba (RLS)
-- siguen decidiendo qué ve cada quien. La tabla admins se queda sin permisos.
grant usage on schema public to anon, authenticated;
grant select on public.cursos to anon, authenticated;
grant insert on public.visitas to anon, authenticated;
grant select on public.visitas to authenticated;
grant select, insert, update on public.alumnos to authenticated;
grant select, insert, update, delete on public.inscripciones, public.videos, public.progreso, public.dudas to authenticated;

-- ---------- Archivos privados (Storage) ----------
-- Sube cada archivo en una carpeta con el id del curso, por ejemplo: intermedio/01_Formulas.xlsx
insert into storage.buckets (id, name, public) values ('archivos', 'archivos', false)
on conflict (id) do nothing;

create policy "alumnos descargan archivos de sus cursos" on storage.objects for select to authenticated
  using (bucket_id = 'archivos' and public.tiene_acceso((storage.foldername(name))[1]));
create policy "admin sube archivos" on storage.objects for insert to authenticated
  with check (bucket_id = 'archivos' and public.is_admin());
create policy "admin cambia archivos" on storage.objects for update to authenticated
  using (bucket_id = 'archivos' and public.is_admin());
create policy "admin borra archivos" on storage.objects for delete to authenticated
  using (bucket_id = 'archivos' and public.is_admin());

-- ---------- Tú como administradora ----------
insert into public.admins (email) values (lower('TU_CORREO@gmail.com'))
on conflict (email) do nothing;
