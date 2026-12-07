-- =====================================================================
-- Clix-Tiles orders — run this ONCE in Supabase → SQL Editor → New query
-- Before running: replace YOUR-EMAIL@example.com (near the bottom) with
-- the email you'll use to sign in to the dashboard.
-- =====================================================================

-- Orders (customer details are saved with each order)
create table if not exists public.orders (
  id             uuid primary key,
  order_number   text not null unique,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  status         text not null default 'new'
                 check (status in ('new', 'confirmed', 'out_for_delivery', 'delivered')),
  customer_name  text not null check (char_length(customer_name) between 1 and 120),
  phone          text not null check (char_length(phone) between 6 and 30),
  customer_email text check (customer_email is null or (char_length(customer_email) <= 200 and customer_email like '%_@_%')),
  confirmation_emailed_at timestamptz,
  city           text not null check (char_length(city) between 1 and 60),
  address        text not null check (char_length(address) between 1 and 300),
  notes          text check (notes is null or char_length(notes) <= 500),
  payment        text not null check (payment in ('Cash on delivery', 'CliQ')),
  items          jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 1 and 50),
  subtotal       numeric(10, 2) not null check (subtotal >= 0),
  savings        numeric(10, 2) not null default 0 check (savings >= 0),
  delivery_fee   numeric(10, 2) not null default 0 check (delivery_fee >= 0 and delivery_fee <= 50),
  total          numeric(10, 2) check (total is null or total >= 0)
);

-- If you ran an earlier version of this file, these add the new email columns
alter table public.orders add column if not exists customer_email text
  check (customer_email is null or (char_length(customer_email) <= 200 and customer_email like '%_@_%'));
alter table public.orders add column if not exists confirmation_emailed_at timestamptz;

create index if not exists orders_created_at_idx on public.orders (created_at desc);

-- Keep updated_at fresh when you change a status
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists orders_touch on public.orders;
create trigger orders_touch before update on public.orders
for each row execute function public.touch_updated_at();

-- Who can open the dashboard
create table if not exists public.admins (
  email text primary key
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.admins
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- Let the website reach the orders table (the rules below decide exactly what each person can do)
grant usage on schema public to anon, authenticated;
grant insert on public.orders to anon, authenticated;
grant select, update on public.orders to authenticated;
revoke all on public.admins from anon, authenticated;
grant execute on function public.is_admin() to authenticated;

-- Security rules
alter table public.orders enable row level security;
alter table public.admins enable row level security;  -- no policies: nobody can read it from the website

drop policy if exists "visitors can place new orders" on public.orders;
create policy "visitors can place new orders" on public.orders
  for insert to anon, authenticated
  with check (status = 'new' and confirmation_emailed_at is null);

drop policy if exists "owner can read orders" on public.orders;
create policy "owner can read orders" on public.orders
  for select to authenticated
  using (public.is_admin());

drop policy if exists "owner can update orders" on public.orders;
create policy "owner can update orders" on public.orders
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- A customer can see their own order (from their private link) —
-- only the order, never the phone number or address.
drop function if exists public.get_order(uuid);
create function public.get_order(p_id uuid)
returns table (
  order_number text, created_at timestamptz, status text, city text, payment text,
  items jsonb, subtotal numeric, savings numeric, delivery_fee numeric, total numeric, first_name text
)
language sql stable security definer set search_path = public as $$
  select order_number, created_at, status, city, payment, items, subtotal, savings,
         delivery_fee, total, split_part(customer_name, ' ', 1)
  from public.orders where id = p_id;
$$;

revoke all on function public.get_order(uuid) from public;
grant execute on function public.get_order(uuid) to anon, authenticated;

-- 👇 Your dashboard email
insert into public.admins (email) values ('YOUR-EMAIL@example.com')
on conflict do nothing;
