import { useEffect, useState } from 'react'
import { Check, CheckCircle2, Copy, Loader2 } from 'lucide-react'
import { useStore } from '../store'
import { formatDelivery, formatPrice } from '../data/products'
import { getPublicOrder, orderTotal, STATUSES, statusLabel, type PublicOrder } from '../data/orders'
import { CLIQ_ALIAS, CLIQ_NAME, whatsappLink } from '../data/config'
import { WhatsAppIcon } from '../components/WhatsAppIcon'

/**
 * Order confirmation — shown right after checkout, and again whenever the
 * customer opens their private link (#order/<id>) to check the status.
 */
export function OrderPage({ id }: { id: string }) {
  const { go } = useStore()
  const [order, setOrder] = useState<PublicOrder | null>(null)
  const [state, setState] = useState<'loading' | 'ready' | 'missing' | 'error'>('loading')
  const [copied, setCopied] = useState(false)
  const [aliasCopied, setAliasCopied] = useState(false)

  useEffect(() => {
    let live = true
    getPublicOrder(id)
      .then((o) => {
        if (!live) return
        setOrder(o)
        setState(o ? 'ready' : 'missing')
      })
      .catch(() => live && setState('error'))
    return () => {
      live = false
    }
  }, [id])

  const link = `${window.location.origin}${window.location.pathname}#order/${id}`
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked — the link is still shown on the page */
    }
  }

  if (state === 'loading') {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="animate-spin text-clix-purple" size={32} />
      </div>
    )
  }

  if (state !== 'ready' || !order) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-[520px] flex-col items-center justify-center gap-4 px-5 text-center">
        <p className="text-xl font-bold">{state === 'missing' ? 'We couldn’t find this order' : 'We couldn’t load your order'}</p>
        <p className="text-clix-muted">Please check your link, or message us and we’ll help.</p>
        <a href={whatsappLink('Hi Clix-Tiles! I need help finding my order.')} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold">
          <WhatsAppIcon /> Chat with us
        </a>
      </div>
    )
  }

  const step = STATUSES.indexOf(order.status)
  const total = orderTotal(order)
  const copyAlias = async () => {
    try {
      await navigator.clipboard.writeText(CLIQ_ALIAS)
      setAliasCopied(true)
      setTimeout(() => setAliasCopied(false), 2000)
    } catch {
      /* clipboard blocked — the alias is still shown on the page */
    }
  }
  const date = new Date(order.created_at).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })

  return (
    <div className="mx-auto max-w-[640px] px-5 py-10 md:py-16">
      <div className="flex flex-col items-center text-center">
        <CheckCircle2 size={56} className="text-clix-green" />
        <h1 className="mt-4 text-[28px] leading-tight font-bold md:text-[36px]">Thank you, {order.first_name}!</h1>
        <p className="mt-2 text-clix-muted">We’ve received your order. We’ll contact you to confirm it and arrange delivery.</p>
        <p className="mt-3 text-sm text-clix-muted">
          We’ll email you when your order is confirmed. If you don’t see it, check your <span className="font-bold text-clix-ink">Spam</span> folder.
        </p>
        <p className="mt-5 rounded-full bg-white px-5 py-2 text-sm font-bold">
          Order number <span className="text-clix-purple">{order.order_number}</span>
        </p>
      </div>

      {/* CliQ payment */}
      {order.payment === 'CliQ' && (
        <section className="mt-8 rounded-3xl border-2 border-clix-purple bg-white p-5 md:p-7">
          <h2 className="text-lg font-bold">Pay by CliQ</h2>
          <p className="mt-1 text-sm text-clix-muted">Send the total from your bank app, then send us the screenshot on WhatsApp.</p>
          <dl className="mt-4 space-y-3">
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-clix-base px-4 py-3">
              <div>
                <dt className="text-xs font-bold tracking-wide text-clix-muted uppercase">CliQ alias</dt>
                <dd className="text-lg font-bold">{CLIQ_ALIAS}</dd>
              </div>
              <button onClick={copyAlias} className="flex shrink-0 items-center gap-1.5 rounded-full border border-clix-line bg-white px-4 py-2 text-sm font-bold">
                {aliasCopied ? <Check size={16} className="text-clix-green" /> : <Copy size={16} />}
                {aliasCopied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="flex justify-between gap-3 px-1">
              <dt className="text-sm text-clix-muted">Name in your bank app</dt>
              <dd className="text-sm font-bold">{CLIQ_NAME}</dd>
            </div>
            <div className="flex justify-between gap-3 px-1">
              <dt className="text-sm text-clix-muted">Amount to send</dt>
              <dd className="text-lg font-bold text-clix-purple">{formatPrice(total)}</dd>
            </div>
          </dl>
          <a
            href={whatsappLink(`Hi Clix-Tiles! Here’s my CliQ payment for order ${order.order_number} (${formatPrice(total)}).`)}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-clix-whatsapp py-4 font-bold text-white"
          >
            <WhatsAppIcon /> Send payment screenshot on WhatsApp
          </a>
        </section>
      )}

      {/* Status */}
      <section className="mt-8 rounded-3xl bg-white p-5 md:p-7">
        <h2 className="text-lg font-bold">Order status</h2>
        <ol className="mt-5 grid grid-cols-4 gap-1">
          {STATUSES.map((s, i) => (
            <li key={s} className="flex flex-col items-center gap-2 text-center">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${i <= step ? 'bg-clix-purple text-white' : 'bg-clix-base text-clix-muted'}`}>
                {i < step ? <Check size={18} /> : i + 1}
              </span>
              <span className={`text-[11px] leading-tight font-semibold md:text-[13px] ${i === step ? 'text-clix-ink' : 'text-clix-muted'}`}>{statusLabel[s]}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Items */}
      <section className="mt-4 rounded-3xl bg-white p-5 md:p-7">
        <h2 className="text-lg font-bold">Your order</h2>
        <p className="text-sm text-clix-muted">{date} · {order.payment} · {order.city}</p>
        <ul className="mt-4 divide-y divide-clix-line">
          {order.items.map((i) => (
            <li key={i.id} className="flex justify-between gap-4 py-3">
              <span>
                {i.qty} × {i.name}
              </span>
              <span className="font-bold">{formatPrice(i.qty * i.price)}</span>
            </li>
          ))}
        </ul>
        {order.savings > 0 && (
          <div className="flex justify-between pt-3 text-sm font-semibold text-clix-red">
            <span>You saved</span>
            <span>{formatPrice(order.savings)}</span>
          </div>
        )}
        <div className="flex justify-between pt-3 text-sm">
          <span className="text-clix-muted">Delivery to {order.city}</span>
          <span className="font-semibold">{formatDelivery(Number(order.delivery_fee ?? 0))}</span>
        </div>
        <div className="flex justify-between pt-2 text-lg font-bold">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </section>

      {/* Private link */}
      <section className="mt-4 rounded-3xl bg-white p-5 md:p-7">
        <h2 className="text-lg font-bold">Check your order anytime</h2>
        <p className="mt-1 text-sm text-clix-muted">Save this page — open it later to see your order status.</p>
        <button onClick={copy} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-clix-line py-3 font-bold">
          {copied ? <Check size={18} className="text-clix-green" /> : <Copy size={18} />}
          {copied ? 'Link copied' : 'Copy my order link'}
        </button>
      </section>

      <button onClick={() => go({ page: 'shop' })} className="mt-8 w-full rounded-full bg-clix-purple py-4 font-bold text-white">
        Continue shopping
      </button>
    </div>
  )
}
