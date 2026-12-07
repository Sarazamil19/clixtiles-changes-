-- =====================================================================
-- Clix-Tiles: delivery fees — run ONCE in Supabase → SQL Editor → New query
-- Adds the delivery fee and total to each order, and lets customers see them.
-- Safe to run again.
-- =====================================================================

alter table public.orders add column if not exists delivery_fee numeric(10, 2) not null default 0
  check (delivery_fee >= 0 and delivery_fee <= 50);
alter table public.orders add column if not exists total numeric(10, 2)
  check (total is null or total >= 0);

-- Orders placed before today: total = subtotal (no delivery was saved)
update public.orders set total = subtotal + delivery_fee where total is null;

-- Customer order page: now also shows delivery and total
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
