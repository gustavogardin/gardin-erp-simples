-- =========================================================
-- GARDIN ERP - Versão Simples
-- Rode este arquivo inteiro no SQL Editor do Supabase
-- =========================================================

create extension if not exists "uuid-ossp";

create type os_status as enum ('aberto', 'em_andamento', 'concluido');
create type payment_status as enum ('nao_pago', 'parcial', 'pago');
create type os_priority as enum ('normal', 'alta', 'urgente');

-- ---------- USUÁRIOS ----------
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  created_at timestamptz not null default now()
);

-- ---------- CLIENTES ----------
create table clients (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  phone text,
  whatsapp text,
  email text,
  address text,
  notes text,
  created_at timestamptz not null default now()
);
create index idx_clients_name on clients using gin (to_tsvector('portuguese', name));

-- ---------- ORDENS DE SERVIÇO (com financeiro embutido, sem tabela separada) ----------
create sequence os_number_seq start 1;

create table service_orders (
  id uuid primary key default uuid_generate_v4(),
  os_number int not null default nextval('os_number_seq') unique,
  client_id uuid not null references clients(id),
  project_name text not null,
  description text,
  deadline date,
  priority os_priority not null default 'normal',
  status os_status not null default 'aberto',
  total_value numeric not null default 0,
  paid_value numeric not null default 0,
  payment_status payment_status not null default 'nao_pago',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_so_status on service_orders (status);

alter table profiles enable row level security;
alter table clients enable row level security;
alter table service_orders enable row level security;

create policy "authenticated_read_profiles" on profiles for select using (auth.role() = 'authenticated');
create policy "authenticated_all_clients" on clients for all using (auth.role() = 'authenticated');
create policy "authenticated_all_service_orders" on service_orders for all using (auth.role() = 'authenticated');
