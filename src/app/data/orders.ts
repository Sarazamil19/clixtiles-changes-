/**
 * Orders: saved to Supabase through its REST API (no extra packages needed).
 * - Customers can only ADD an order and look up their own order by its private link.
 * - Only the owner (signed in, and listed in the `admins` table) can read and update orders.
 * Database rules live in supabase/setup.sql.
 */
import {
  CLIQ_ALIAS,
  CLIQ_NAME,
  customerEmailsReady,
  deliveryFeeFor,
  EMAILJS_OWNER_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  GIFT_WRAP_ID,
  GIFT_WRAP_PRICE,
  ORDER_EMAIL,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
} from './config'
import { formatDelivery, formatPrice, type Product } from './products'
import { adSource } from './adSource'

export const STATUSES = ['new', 'confirmed', 'out_for_delivery', 'delivered'] as const
export type OrderStatus = (typeof STATUSES)[number]

export const statusLabel: Record<OrderStatus, string> = {
  new: 'New',
  confirmed: 'Confirmed',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
}

export const statusColor: Record<OrderStatus, string> = {
  new: 'bg-clix-red text-white',
  confirmed: 'bg-clix-purple text-white',
  out_for_delivery: 'bg-clix-orange text-clix-ink',
  delivered: 'bg-clix-green text-clix-ink',
}

export type OrderItem = { id: string; name: string; qty: number; price: number; compareAt?: number }

export type Order = {
  id: string
  order_number: string
  created_at: string
  status: OrderStatus
  customer_name: string
  phone: string
  customer_email: string | null
  /** When the "order confirmed" email was sent to the customer */
  confirmation_emailed_at: string | null
  city: string
  address: string
  notes: string | null
  payment: 'Cash on delivery' | 'CliQ'
  items: OrderItem[]
  subtotal: number
  savings: number
  /** Delivery fee for the customer's city (JD) */
  delivery_fee: number
  /** subtotal + delivery_fee — the amount the customer pays */
  total: number
}

/** What a customer can see on their confirmation link (no phone or address). */
export type PublicOrder = Pick<Order, 'order_number' | 'created_at' | 'status' | 'city' | 'payment' | 'items' | 'subtotal' | 'savings' | 'delivery_fee' | 'total'> & {
  first_name: string
}

export type NewOrder = Pick<Order, 'customer_name' | 'phone' | 'customer_email' | 'city' | 'address' | 'notes' | 'payment'>

/* ---------------- helpers ---------------- */

const rest = (path: string) => `${SUPABASE_URL}/rest/v1/${path}`

/**
 * The project key always goes in `apikey`. `Authorization` carries only a
 * signed-in user's token — new `sb_publishable_` keys aren't tokens and are
 * rejected there. (Old-style `eyJ…` anon keys still work either way.)
 */
function headers(token?: string): Record<string, string> {
  const h: Record<string, string> = { apikey: SUPABASE_ANON_KEY, 'Content-Type': 'application/json' }
  if (token) h.Authorization = `Bearer ${token}`
  return h
}

async function fail(res: Response): Promise<never> {
  let msg = `${res.status}`
  try {
    const body = await res.json()
    msg = body.message || body.error_description || body.msg || msg
  } catch {
    /* not JSON */
  }
  throw new Error(msg)
}

function newId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  // Fallback for very old browsers
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

/** Short, readable order number, e.g. CT-7K3QX9 */
function newOrderNumber() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let s = ''
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)]
  return `CT-${s}`
}

/* ---------------- customers ---------------- */

/** Adds "[From ad: …]" to the order notes, so the dashboard and email show which ad brought the order */
function withAdSource(notes: string | null) {
  const ad = adSource()
  const tag = ad ? `[From ad: ${ad}]` : ''
  const text = [notes?.trim(), tag].filter(Boolean).join(' ')
  return text ? text.slice(0, 500) : null
}

export async function placeOrder(details: NewOrder, bag: { product: Product; qty: number }[], giftWrap = false) {
  const items: OrderItem[] = bag.map(({ product, qty }) => ({
    id: product.id,
    name: product.name,
    qty,
    price: product.price,
    ...(product.compareAt ? { compareAt: product.compareAt } : {}),
  }))
  // Free delivery is based on the products only, not the gift wrapping
  const productsTotal = items.reduce((n, i) => n + i.qty * i.price, 0)
  if (giftWrap && GIFT_WRAP_PRICE > 0) items.push({ id: GIFT_WRAP_ID, name: 'Gift wrapping 🎁', qty: 1, price: GIFT_WRAP_PRICE })
  const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0)
  const savings = items.reduce((n, i) => n + (i.compareAt ? (i.compareAt - i.price) * i.qty : 0), 0)
  const delivery_fee = deliveryFeeFor(details.city, productsTotal)
  const order = {
    id: newId(),
    order_number: newOrderNumber(),
    status: 'new' as const,
    ...details,
    customer_email: details.customer_email || null,
    notes: withAdSource(details.notes),
    items,
    subtotal,
    savings,
    delivery_fee,
    total: subtotal + delivery_fee,
  }

  const res = await fetch(rest('orders'), {
    method: 'POST',
    headers: { ...headers(), Prefer: 'return=minimal' },
    body: JSON.stringify(order),
  })
  if (!res.ok) await fail(res)

  emailOwner({ ...order, confirmation_emailed_at: null }).catch(() => {
    /* the order is saved even if the email fails */
  })
  return order
}

/** Customer's own order, looked up by its private id */
export async function getPublicOrder(id: string): Promise<PublicOrder | null> {
  const res = await fetch(rest('rpc/get_order'), {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ p_id: id }),
  })
  if (!res.ok) await fail(res)
  const rows = (await res.json()) as PublicOrder[]
  return rows[0] ?? null
}

/** Sends an email through EmailJS using one of your templates */
async function sendEmail(templateId: string, params: Record<string, string>) {
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: EMAILJS_SERVICE_ID,
      template_id: templateId,
      user_id: EMAILJS_PUBLIC_KEY,
      template_params: params,
    }),
  })
  if (!res.ok) throw new Error(await res.text())
}

/** Total the customer pays (older orders saved before delivery fees have no total) */
export const orderTotal = (o: { subtotal: number; delivery_fee?: number | null; total?: number | null }) =>
  Number(o.total ?? Number(o.subtotal) + Number(o.delivery_fee ?? 0))

/** How to pay by CliQ — used in the confirmation email */
export const cliqInstructions = (amount: number, orderNumber: string) =>
  `Please send ${formatPrice(amount)} by CliQ to the alias ${CLIQ_ALIAS} (${CLIQ_NAME}), then send us a screenshot of the payment on WhatsApp with your order number ${orderNumber}.`

const itemLines = (items: OrderItem[]) => items.map((i) => `${i.qty} × ${i.name} — ${formatPrice(i.qty * i.price)}`).join('\n')

const escapeHtml = (t: string) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/** Items one per line, for formatted (HTML) email templates: use {{{items_html}}} */
const itemsHtml = (items: OrderItem[]) => items.map((i) => escapeHtml(`${i.qty} × ${i.name} — ${formatPrice(i.qty * i.price)}`)).join('<br>')

/** Emails you (the owner) every new order */
async function emailOwner(o: Omit<Order, 'created_at'>) {
  if (!ORDER_EMAIL || !EMAILJS_SERVICE_ID || !EMAILJS_PUBLIC_KEY || !EMAILJS_OWNER_TEMPLATE_ID) return
  await sendEmail(EMAILJS_OWNER_TEMPLATE_ID, {
    to_email: ORDER_EMAIL,
    order_number: o.order_number,
    customer_name: o.customer_name,
    phone: o.phone,
    customer_email: o.customer_email || '—',
    address: `${o.address}, ${o.city}`,
    notes: o.notes || '—',
    payment: o.payment,
    items: itemLines(o.items),
    items_html: itemsHtml(o.items),
    subtotal: formatPrice(o.subtotal),
    delivery: formatDelivery(o.delivery_fee),
    total: formatPrice(o.total),
  })
}

/* ---------------- owner (dashboard) ---------------- */

const SESSION_KEY = 'clix-admin-session'
type Session = { access_token: string; refresh_token: string; expires_at: number; email: string }

function saveSession(s: Session | null) {
  try {
    if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s))
    else localStorage.removeItem(SESSION_KEY)
  } catch {
    /* storage unavailable — stays signed in for this visit only */
  }
  memorySession = s
}

let memorySession: Session | null = null

export function currentSession(): Session | null {
  if (memorySession) return memorySession
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    memorySession = raw ? JSON.parse(raw) : null
  } catch {
    memorySession = null
  }
  return memorySession
}

async function auth(grant: 'password' | 'refresh_token', body: object): Promise<Session> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=${grant}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) await fail(res)
  const data = await res.json()
  const s: Session = {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: Date.now() + data.expires_in * 1000,
    email: data.user?.email ?? '',
  }
  saveSession(s)
  return s
}

export const signIn = (email: string, password: string) => auth('password', { email, password })
export const signOut = () => saveSession(null)

async function token(): Promise<string> {
  const s = currentSession()
  if (!s) throw new Error('signed-out')
  if (Date.now() < s.expires_at - 60_000) return s.access_token
  try {
    return (await auth('refresh_token', { refresh_token: s.refresh_token })).access_token
  } catch {
    signOut()
    throw new Error('signed-out')
  }
}

export async function listOrders(): Promise<Order[]> {
  const res = await fetch(rest('orders?select=*&order=created_at.desc'), { headers: headers(await token()) })
  if (!res.ok) await fail(res)
  return res.json()
}

export async function setOrderStatus(id: string, status: OrderStatus) {
  const res = await fetch(rest(`orders?id=eq.${encodeURIComponent(id)}`), {
    method: 'PATCH',
    headers: { ...headers(await token()), Prefer: 'return=minimal' },
    body: JSON.stringify({ status }),
  })
  if (!res.ok) await fail(res)
}

/** Customer's private order link (works from the published site) */
export const orderLink = (id: string) => `${window.location.origin}${window.location.pathname}#order/${id}`

/**
 * Emails the customer that their order is confirmed (EmailJS), then records
 * the time so it isn't sent twice by accident.
 */
export async function emailCustomerConfirmed(o: Order) {
  if (!customerEmailsReady()) throw new Error('not-set-up')
  if (!o.customer_email) throw new Error('no-email')
  await sendEmail(EMAILJS_TEMPLATE_ID, {
    to_email: o.customer_email,
    to_name: o.customer_name.split(' ')[0],
    order_number: o.order_number,
    items: itemLines(o.items),
    items_html: itemsHtml(o.items),
    subtotal: formatPrice(Number(o.subtotal)),
    delivery: formatDelivery(Number(o.delivery_fee ?? 0)),
    total: formatPrice(orderTotal(o)),
    payment: o.payment,
    cliq_note:
      o.payment === 'CliQ'
        ? cliqInstructions(orderTotal(o), o.order_number)
        : `Please have ${formatPrice(orderTotal(o))} ready in cash when your order arrives.`,
    address: `${o.address}, ${o.city}`,
    order_link: orderLink(o.id),
  })

  const sentAt = new Date().toISOString()
  const save = await fetch(rest(`orders?id=eq.${encodeURIComponent(o.id)}`), {
    method: 'PATCH',
    headers: { ...headers(await token()), Prefer: 'return=minimal' },
    body: JSON.stringify({ confirmation_emailed_at: sentAt }),
  })
  if (!save.ok) await fail(save)
  return sentAt
}
