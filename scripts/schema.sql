-- Esquema de la base de datos (PostgreSQL / Supabase).
--
-- Cómo aplicarlo:
--   1. Opción automática:  node scripts/init-db.js "postgresql://..."
--   2. Opción manual: pegar este archivo en Supabase -> SQL Editor -> Run.
--
-- Las sentencias usan IF NOT EXISTS, así que se puede ejecutar varias veces.

create table if not exists public.servicios (
    id serial primary key,
    nombre varchar(255) not null,
    descripcion text not null
);

create table if not exists public.productos (
    id serial primary key,
    nombre varchar(255) not null,
    descripcion text not null
);

-- Cierra el acceso público de la Data API de Supabase (anon/authenticated).
-- La API Express se conecta como `postgres` (propietario de las tablas), por lo
-- que sigue funcionando con normalidad.
alter table public.servicios enable row level security;
alter table public.productos enable row level security;
