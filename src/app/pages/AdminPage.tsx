import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { ChevronDown, Loader2, LogOut, Mail, MailCheck, Phone, RefreshCw, Search } from 'lucide-react'
import { Logo } from '../components/Logo'
import { useStore } from '../store'
import { WhatsAppIcon } from '../components/WhatsAppIcon'
import { formatDelivery, formatPrice } from '../data/products'
import { customerEmailsReady, GIFT_WRAP_ID, ordersReady } from '../data/config'
import {
  currentSession,
  emailCustomerConfirmed,
  listOrders,
  orderTotal,
  setOrderStatus,
  signIn,
  signOut,
  STATUSES,
  statusColor,
  statusLabel,
  type Order,
  type OrderStatus,
} from '../data/orders'

/**
 * Owner dashboard — open the site with #admin at the end of the link.
 * Sign in with the email + password created in Supabase (see SETUP-ORDERS.md).
 */
export function AdminPage() {
  const [signedIn, setSignedIn] = useState(() => Boolean(currentSession()))

  if (!ordersReady()) {
    return (
      <Shell>
        <div className="mx-auto max-w-[480px] rounded-3xl bg-white p-8 text-center">
          <h1 className="text-2xl font-bold">Orders aren’t connected yet</h1>
          <p className="mt-3 text-clix-muted">
            Add your Supabase URL and key in <code className="rounded bg-clix-base px-1.5">src/app/data/config.ts</code> — the steps are in SETUP-ORDERS.md.
          </p>
        </div>
      </Shell>
    )
  }

  return <Shell onSignOut={signedIn ? () => (signOut(), setSignedIn(false)) : undefined}>{signedIn ? <Dashboard onSignedOut={() => setSignedIn(false)} /> : <SignIn onDone={() => setSignedIn(true)} />}</Shell>
}

function Shell({ children, onSignOut }: { children: ReactNode; onSignOut?: () => void }) {
  const { go } = useStore()
  return (
    <div className="min-h-screen bg-clix-base font-sans text-clix-ink">
      <header className="flex items-center justify-between border-b border-clix-line bg-white px-5 py-4 md:px-10">
        <div className="flex items-center gap-3">
          <Logo variant="secondary" className="h-8" />
          <span className="hidden text-sm font-bold text-clix-muted sm:inline">Orders</span>
        </div>
        <div className="flex items-center gap-5">
          <button onClick={() => go({ page: 'home' })} className="text-sm font-bold text-clix-muted hover:text-clix-ink">
            View shop
          </button>
        {onSignOut && (
          <button onClick={onSignOut} className="flex items-center gap-2 text-sm font-bold text-clix-muted hover:text-clix-ink">
            <LogOut size={16} /> Sign out
          </button>
        )}
        </div>
      </header>
      <main className="px-4 py-6 md:px-10 md:py-10">{children}</main>
    </div>
  )
}

/* ---------------- sign in ---------------- */

function SignIn({ onDone }: { onDone: () => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      await signIn(String(f.get('email')).trim(), String(f.get('password')))
      onDone()
    } catch {
      setError('Wrong email or password.')
    } finally {
      setBusy(false)
    }
  }

  const field = 'w-full rounded-xl border border-clix-line bg-white px-4 py-3 text-base outline-none focus:border-clix-purple'
  return (
    <form onSubmit={submit} className="mx-auto mt-10 max-w-[400px] space-y-3 rounded-3xl bg-white p-7">
      <h1 className="text-2xl font-bold">Sign in</h1>
      <p className="pb-2 text-sm text-clix-muted">Manage your Clix-Tiles orders.</p>
      <input name="email" type="email" required placeholder="Email" autoComplete="username" className={field} />
      <input name="password" type="password" required placeholder="Password" autoComplete="current-password" className={field} />
      {error && <p className="text-sm font-semibold text-clix-red">{error}</p>}
      <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-full bg-clix-purple py-3.5 font-bold text-white disabled:opacity-60">
        {busy && <Loader2 size={18} className="animate-spin" />} Sign in
      </button>
    </form>
  )
}

/* ---------------- dashboard ---------------- */

type Tab = 'orders' | 'customers'
type Filter = 'all' | OrderStatus

function Dashboard({ onSignedOut }: { onSignedOut: () => void }) {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tab, setTab] = useState<Tab>('orders')
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    try {
      setOrders(await listOrders())
      setError('')
    } catch (e) {
      if (e instanceof Error && e.message === 'signed-out') onSignedOut()
      else setError('Couldn’t load orders. Check your connection and press refresh.')
    } finally {
      setLoading(false)
    }
  }, [onSignedOut])

  // Load now, then check for new orders every minute
  useEffect(() => {
    load()
    const t = setInterval(load, 60_000)
    return () => clearInterval(t)
  }, [load])

  /** Emails the customer that their order is confirmed */
  const sendConfirmation = async (o: Order) => {
    setNotice('')
    try {
      const at = await emailCustomerConfirmed(o)
      setOrders((os) => os.map((x) => (x.id === o.id ? { ...x, confirmation_emailed_at: at } : x)))
      setNotice(`Confirmation email sent to ${o.customer_email}.`)
    } catch (e) {
      const m = e instanceof Error ? e.message : ''
      if (m === 'signed-out') onSignedOut()
      else if (m === 'not-set-up') setError('Customer emails aren’t set up yet — see SETUP-ORDERS.md, step 6.')
      else if (m !== 'no-email') setError(`Couldn’t email ${o.customer_name}. Please try “Send confirmation email” again.${m ? ` (EmailJS says: ${m.slice(0, 200)})` : ''}`)
    }
  }

  const changeStatus = async (id: string, status: OrderStatus) => {
    const before = orders
    const order = orders.find((o) => o.id === id)
    setOrders((os) => os.map((o) => (o.id === id ? { ...o, status } : o)))
    setError('')
    try {
      await setOrderStatus(id, status)
    } catch (e) {
      setOrders(before)
      if (e instanceof Error && e.message === 'signed-out') onSignedOut()
      else setError('Couldn’t save the new status. Please try again.')
      return
    }
    // Marking an order Confirmed emails the customer (once)
    if (status === 'confirmed' && order?.customer_email && !order.confirmation_emailed_at && customerEmailsReady()) {
      await sendConfirmation({ ...order, status })
    }
  }

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: orders.length, new: 0, confirmed: 0, out_for_delivery: 0, delivered: 0 }
    orders.forEach((o) => c[o.status]++)
    return c
  }, [orders])

  const delivered = orders.filter((o) => o.status === 'delivered').reduce((n, o) => n + orderTotal(o), 0)
  const open = orders.filter((o) => o.status !== 'delivered').reduce((n, o) => n + orderTotal(o), 0)

  const q = query.trim().toLowerCase()
  const match = (o: Order) =>
    !q || [o.customer_name, o.phone, o.order_number, o.city, o.customer_email ?? ''].some((v) => v.toLowerCase().includes(q))
  const shown = orders.filter((o) => (filter === 'all' || o.status === filter) && match(o))

  return (
    <div className="mx-auto max-w-[1100px]">
      {/* Summary */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="New orders" value={String(counts.new)} accent="text-clix-red" />
        <Stat label="In progress" value={String(counts.confirmed + counts.out_for_delivery)} />
        <Stat label="Open orders value" value={formatPrice(open)} />
        <Stat label="Delivered sales" value={formatPrice(delivered)} accent="text-clix-green" />
      </div>

      {/* Tabs + tools */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex rounded-full bg-white p-1">
          {(['orders', 'customers'] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-full px-5 py-2 text-sm font-bold capitalize ${tab === t ? 'bg-clix-purple text-white' : 'text-clix-muted'}`}>
              {t}
            </button>
          ))}
        </div>
        <label className="flex min-w-[200px] flex-1 items-center gap-2 rounded-full bg-white px-4 py-2.5">
          <Search size={16} className="text-clix-muted" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, phone or order no." className="w-full bg-transparent text-sm outline-none" />
        </label>
        <button onClick={load} aria-label="Refresh" className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {error && <p className="mt-4 rounded-xl bg-clix-red/10 px-4 py-3 text-sm font-semibold text-clix-red">{error}</p>}
      {notice && <p className="mt-4 rounded-xl bg-clix-green/20 px-4 py-3 text-sm font-semibold">{notice}</p>}

      {tab === 'orders' ? (
        <>
          <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto">
            {(['all', ...STATUSES] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold ${filter === f ? 'border-clix-ink bg-clix-ink text-white' : 'border-clix-line bg-white'}`}
              >
                {f === 'all' ? 'All' : statusLabel[f]} <span className="opacity-60">{counts[f]}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 space-y-3">
            {shown.map((o) => (
              <OrderRow key={o.id} order={o} onStatus={(s) => changeStatus(o.id, s)} onEmail={() => sendConfirmation(o)} />
            ))}
            {!loading && shown.length === 0 && <Empty any={orders.length > 0} />}
          </div>
        </>
      ) : (
        <Customers orders={orders.filter(match)} />
      )}
    </div>
  )
}

function Stat({ label, value, accent = '' }: { label: string; value: string; accent?: string }) {
  return (
    <div className="rounded-2xl bg-white p-4 md:p-5">
      <p className="text-xs font-bold text-clix-muted md:text-sm">{label}</p>
      <p className={`mt-1 text-xl font-bold md:text-2xl ${accent}`}>{value}</p>
    </div>
  )
}

function Empty({ any }: { any: boolean }) {
  return (
    <div className="rounded-2xl bg-white p-8 text-center text-clix-muted">
      {any ? 'No orders match.' : 'No orders yet. New orders appear here automatically.'}
    </div>
  )
}

const waNumber = (phone: string) => {
  const d = phone.replace(/\D/g, '')
  if (d.startsWith('00')) return d.slice(2)
  if (d.startsWith('0')) return `962${d.slice(1)}` // Jordanian local number
  return d
}

function OrderRow({ order: o, onStatus, onEmail }: { order: Order; onStatus: (s: OrderStatus) => void; onEmail: () => Promise<void> }) {
  const [open, setOpen] = useState(o.status === 'new')
  const [sending, setSending] = useState(false)
  const email = async () => {
    setSending(true)
    await onEmail()
    setSending(false)
  }
  const date = new Date(o.created_at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })
  const count = o.items.filter((i) => i.id !== GIFT_WRAP_ID).reduce((n, i) => n + i.qty, 0)
  const wrapped = o.items.some((i) => i.id === GIFT_WRAP_ID)

  return (
    <article className="rounded-2xl bg-white">
      <div className="flex flex-wrap items-center gap-3 p-4 md:flex-nowrap md:px-5">
        <button onClick={() => setOpen(!open)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
          <ChevronDown size={18} className={`shrink-0 text-clix-muted transition-transform ${open ? 'rotate-180' : ''}`} />
          <div className="min-w-0">
            <p className="font-bold">
              {o.customer_name} <span className="font-semibold text-clix-muted">· {o.city}</span>
            </p>
            <p className="text-xs text-clix-muted md:text-sm">
              {o.order_number} · {date} · {count} item{count === 1 ? '' : 's'}
              {wrapped && <span className="ml-1.5 rounded-full bg-clix-red px-2 py-0.5 text-xs font-bold text-white">🎁 Gift wrap</span>}
            </p>
          </div>
        </button>
        <p className="font-bold">{formatPrice(orderTotal(o))}</p>
        <select
          value={o.status}
          onChange={(e) => onStatus(e.target.value as OrderStatus)}
          aria-label="Order status"
          className={`rounded-full px-3 py-2 text-sm font-bold outline-none ${statusColor[o.status]}`}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s} className="bg-white text-clix-ink">
              {statusLabel[s]}
            </option>
          ))}
        </select>
      </div>

      {open && (
        <div className="grid gap-5 border-t border-clix-line p-4 md:grid-cols-2 md:px-5">
          <div className="space-y-1.5 text-sm">
            <p className="text-xs font-bold tracking-wide text-clix-muted uppercase">Customer</p>
            <p className="font-bold">{o.customer_name}</p>
            <p>{o.phone}</p>
            {o.customer_email && <p>{o.customer_email}</p>}
            <p>
              {o.address}, {o.city}
            </p>
            {o.notes && <p className="rounded-lg bg-clix-base px-3 py-2">“{o.notes}”</p>}
            <p>
              Payment: <span className="font-bold">{o.payment}</span>
            </p>
            <div className="flex gap-2 pt-2">
              <a href={`tel:${o.phone}`} className="flex items-center gap-1.5 rounded-full border border-clix-line px-4 py-2 font-bold">
                <Phone size={15} /> Call
              </a>
              <a
                href={`https://wa.me/${waNumber(o.phone)}?text=${encodeURIComponent(`Hi ${o.customer_name.split(' ')[0]}! This is Clix-Tiles about your order ${o.order_number}.`)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-clix-line px-4 py-2 font-bold"
              >
                <WhatsAppIcon /> WhatsApp
              </a>
            </div>
            {o.customer_email && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {o.confirmation_emailed_at && (
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-clix-muted">
                    <MailCheck size={15} className="text-clix-green" />
                    Confirmation emailed {new Date(o.confirmation_emailed_at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })}
                  </span>
                )}
                <button onClick={email} disabled={sending} className="flex items-center gap-1.5 rounded-full border border-clix-line px-4 py-2 font-bold disabled:opacity-60">
                  {sending ? <Loader2 size={15} className="animate-spin" /> : <Mail size={15} />}
                  {o.confirmation_emailed_at ? 'Resend confirmation email' : 'Send confirmation email'}
                </button>
              </div>
            )}
          </div>
          <div className="text-sm">
            <p className="text-xs font-bold tracking-wide text-clix-muted uppercase">Items</p>
            <ul className="mt-1.5 divide-y divide-clix-line">
              {o.items.map((i) => (
                <li key={i.id} className="flex justify-between gap-3 py-2">
                  <span>
                    {i.qty} × {i.name}
                  </span>
                  <span className="font-bold">{formatPrice(i.qty * i.price)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-clix-line pt-2">
              <span className="text-clix-muted">Delivery to {o.city}</span>
              <span>{formatDelivery(Number(o.delivery_fee ?? 0))}</span>
            </div>
            <div className="flex justify-between pt-1 font-bold">
              <span>Total{o.payment === 'CliQ' ? ' · CliQ' : ' · cash'}</span>
              <span>{formatPrice(orderTotal(o))}</span>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

/* ---------------- customers ---------------- */

function Customers({ orders }: { orders: Order[] }) {
  const customers = useMemo(() => {
    const map = new Map<string, { name: string; phone: string; city: string; address: string; orders: number; spent: number; last: string }>()
    // orders arrive newest first, so the first one seen holds the latest details
    orders.forEach((o) => {
      const key = o.phone.replace(/\D/g, '')
      const c = map.get(key)
      if (c) {
        c.orders++
        c.spent += orderTotal(o)
      } else {
        map.set(key, { name: o.customer_name, phone: o.phone, city: o.city, address: o.address, orders: 1, spent: orderTotal(o), last: o.created_at })
      }
    })
    return [...map.values()]
  }, [orders])

  if (customers.length === 0) return <div className="mt-4"><Empty any={false} /></div>

  return (
    <div className="mt-4 overflow-x-auto rounded-2xl bg-white">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-clix-line text-xs text-clix-muted uppercase">
          <tr>
            <th className="px-5 py-3">Customer</th>
            <th className="px-3 py-3">Phone</th>
            <th className="px-3 py-3">City</th>
            <th className="px-3 py-3 text-right">Orders</th>
            <th className="px-3 py-3 text-right">Spent</th>
            <th className="px-5 py-3 text-right">Last order</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-clix-line">
          {customers.map((c) => (
            <tr key={c.phone}>
              <td className="px-5 py-3">
                <p className="font-bold">{c.name}</p>
                <p className="text-xs text-clix-muted">{c.address}</p>
              </td>
              <td className="px-3 py-3">
                <a href={`tel:${c.phone}`} className="underline">
                  {c.phone}
                </a>
              </td>
              <td className="px-3 py-3">{c.city}</td>
              <td className="px-3 py-3 text-right font-bold">{c.orders}</td>
              <td className="px-3 py-3 text-right font-bold">{formatPrice(c.spent)}</td>
              <td className="px-5 py-3 text-right">{new Date(c.last).toLocaleDateString('en-GB', { dateStyle: 'medium' })}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
