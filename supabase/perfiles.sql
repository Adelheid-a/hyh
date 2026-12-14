-- HYH: respuestas del cuestionario de la primera vez (una fila por persona).
-- Se corre una vez en el SQL Editor del proyecto "Rutina". Las tablas dias y ajustes ya existen y se comparten:
-- cada quien ve solo lo suyo por RLS.

create table if not exists public.perfiles (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  respuestas jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.perfiles enable row level security;

drop policy if exists "perfil propio" on public.perfiles;
create policy "perfil propio" on public.perfiles for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.perfiles to authenticated;
grant all on public.perfiles to service_role;
revoke all on public.perfiles from anon;
