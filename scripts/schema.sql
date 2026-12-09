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

create table if not exists public.users (
    id serial primary key,
    name varchar(255) not null,
    email varchar(255) not null unique,
    password varchar(255) not null,
    role varchar(50) not null default 'admin',
    created_at timestamptz not null default now()
);

-- Aplica el rol por defecto a bases de datos creadas antes de este cambio
-- (la sentencia es idempotente).
alter table public.users alter column role set default 'admin';

-- Cierra el acceso público de la Data API de Supabase (anon/authenticated).
-- La API Express se conecta como `postgres` (propietario de las tablas), por lo
-- que sigue funcionando con normalidad.
alter table public.servicios enable row level security;
alter table public.productos enable row level security;
alter table public.users enable row level security;
