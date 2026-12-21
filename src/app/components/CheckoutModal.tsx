import { useEffect, useState, type FormEvent } from 'react'
import { Check, Gift, Loader2, X } from 'lucide-react'
import { useStore } from '../store'
import { formatDelivery, formatPrice } from '../data/products'
import { jordanCities } from '../data/content'
import { deliveryFeeFor, GIFT_WRAP_PRICE, ordersReady } from '../data/config'
import { placeOrder } from '../data/orders'
import { track } from '../data/pixel'

type Payment = 'Cash on delivery' | 'CliQ'

/**
 * Checkout: collects delivery details, saves the order to the Clix-Tiles
 * dashboard and opens the confirmation page.
 * Payment is cash on delivery or CliQ — no card payments.
 */
export function CheckoutModal() {
  const { checkoutOpen, setCheckoutOpen, bag, subtotal, clearBag, go } = useStore()
  const [payment, setPayment] = useState<Payment>('Cash on delivery')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [city, setCity] = useState('Amman')
  const [giftWrap, setGiftWrap] = useState(false)

  // Meta Pixel: checkout opened
  useEffect(() => {
    if (checkoutOpen && bag.length) {
      track('InitiateCheckout', { content_ids: bag.map((l) => l.product.id), num_items: bag.reduce((n, l) => n + l.qty, 0), value: subtotal, currency: 'JOD' })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkoutOpen])

  if (!checkoutOpen) return null
  const delivery = deliveryFeeFor(city, subtotal)
  const wrapFee = giftWrap && GIFT_WRAP_PRICE > 0 ? GIFT_WRAP_PRICE : 0
  const total = subtotal + wrapFee + delivery

  const close = () => {
    if (saving) return
    setCheckoutOpen(false)
    setError('')
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!ordersReady()) {
      setError('Online ordering is being set up — please try again soon.')
      return
    }
    const f = new FormData(e.currentTarget)
    const text = (k: string) => String(f.get(k) ?? '').trim()
    setSaving(true)
    setError('')
    try {
      const order = await placeOrder(
        { customer_name: text('name'), phone: text('phone'), customer_email: text('email') || null, city: text('city'), address: text('address'), notes: text('notes'), payment },
        bag,
        giftWrap,
      )
      // Meta Pixel: a real order — this is what the ads learn from
      track('Purchase', {
        content_ids: bag.map((l) => l.product.id),
        content_type: 'product',
        num_items: bag.reduce((n, l) => n + l.qty, 0),
        value: order.total,
        currency: 'JOD',
      })
      clearBag()
      setGiftWrap(false)
      setCheckoutOpen(false)
      go({ page: 'order', id: order.id })
    } catch {
      setError('Sorry, we couldn’t place your order. Please check your connection and try again.')
    } finally {
      setSaving(false)
    }
  }

  const field = 'w-full rounded-xl border border-clix-line bg-white px-4 py-3 text-base outline-none focus:border-clix-purple'

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center" role="dialog" aria-modal="true" aria-label="Checkout">
      <button className="absolute inset-0 bg-clix-ink/45" aria-label="Close checkout" onClick={close} />
      <div className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-clix-base p-5 md:max-w-[520px] md:rounded-3xl md:p-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold md:text-[28px]">Checkout</h2>
          <button onClick={close} aria-label="Close">
            <X size={22} />
          </button>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-3">
            <input name="name" required maxLength={120} placeholder="Full name" className={field} autoComplete="name" />
            <input name="phone" required type="tel" minLength={7} maxLength={30} placeholder="Phone number (07X XXX XXXX)" className={field} autoComplete="tel" />
            <input name="email" type="email" maxLength={200} placeholder="Email — we’ll email you when your order is confirmed" className={field} autoComplete="email" />
            <select name="city" required value={city} onChange={(e) => setCity(e.target.value)} className={field}>
              {jordanCities.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <input name="address" required maxLength={300} placeholder="Area, street, building" className={field} autoComplete="street-address" />
            <textarea name="notes" maxLength={500} placeholder="Notes (optional)" rows={2} className={field} />

            {GIFT_WRAP_PRICE > 0 && (
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 ${giftWrap ? 'border-clix-red bg-clix-red/5' : 'border-clix-line bg-white'}`}
              >
                <input type="checkbox" className="sr-only" checked={giftWrap} onChange={(e) => setGiftWrap(e.target.checked)} />
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${giftWrap ? 'border-clix-red bg-clix-red text-white' : 'border-clix-line bg-white'}`}
                  aria-hidden
                >
                  {giftWrap && <Check size={16} strokeWidth={3} />}
                </span>
                <Gift size={22} className="shrink-0 text-clix-red" />
                <span className="flex-1 text-sm">
                  <span className="block font-bold">Gift-wrap my order</span>
                  <span className="text-clix-muted">Wrapped and ready to give 🎁</span>
                </span>
                <span className="text-sm font-bold text-clix-red">+{formatPrice(GIFT_WRAP_PRICE)}</span>
              </label>
            )}

            <fieldset className="pt-2">
              <legend className="mb-2 text-sm font-bold">Payment</legend>
              <div className="grid grid-cols-2 gap-2">
                {(['Cash on delivery', 'CliQ'] as Payment[]).map((p) => (
                  <label key={p} className={`cursor-pointer rounded-xl border px-4 py-3 text-center text-sm font-bold ${payment === p ? 'border-clix-purple bg-clix-purple-tint/40 text-clix-ink' : 'border-clix-line bg-white text-clix-muted'}`}>
                    <input type="radio" name="payment" className="sr-only" checked={payment === p} onChange={() => setPayment(p)} />
                    {p}
                  </label>
                ))}
              </div>
            </fieldset>

            {payment === 'CliQ' && (
              <p className="rounded-xl bg-clix-purple-tint/40 px-4 py-3 text-sm">
                After you place your order, you’ll see our CliQ details. Pay the total, then send us the screenshot on WhatsApp.
              </p>
            )}

            <div className="space-y-1.5 pt-3 text-sm">
              <div className="flex justify-between">
                <span className="text-clix-muted">Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              {wrapFee > 0 && (
                <div className="flex justify-between">
                  <span className="text-clix-muted">Gift wrapping</span>
                  <span className="font-semibold">{formatPrice(wrapFee)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-clix-muted">Delivery to {city}</span>
                <span className={`font-semibold ${delivery === 0 ? 'text-clix-purple' : ''}`}>{delivery === 0 ? 'Free 🎉' : formatPrice(delivery)}</span>
              </div>
            </div>
            <div className="flex justify-between border-t border-clix-line pt-3 text-lg font-bold">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            {error && <p className="rounded-xl bg-clix-red/10 px-4 py-3 text-sm font-semibold text-clix-red">{error}</p>}
            <button
              disabled={bag.length === 0 || saving}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-clix-purple py-4 font-bold text-white disabled:opacity-50"
            >
              {saving && <Loader2 size={18} className="animate-spin" />}
              {saving ? 'Placing your order…' : `Place order · ${formatPrice(total)}`}
            </button>
          </form>
      </div>
    </div>
  )
}
