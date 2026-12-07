import { useState, type FormEvent } from 'react'
import { Loader2, X } from 'lucide-react'
import { useStore } from '../store'
import { formatPrice } from '../data/products'
import { jordanCities } from '../data/content'
import { ordersReady } from '../data/config'
import { placeOrder } from '../data/orders'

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
  if (!checkoutOpen) return null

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
      )
      clearBag()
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
            <select name="city" required defaultValue="Amman" className={field}>
              {jordanCities.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <input name="address" required maxLength={300} placeholder="Area, street, building" className={field} autoComplete="street-address" />
            <textarea name="notes" maxLength={500} placeholder="Notes (optional)" rows={2} className={field} />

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

            <div className="flex justify-between pt-3 text-lg font-bold">
              <span>Total (excl. delivery)</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-clix-muted">Delivery fee is confirmed with your order.</p>
            {error && <p className="rounded-xl bg-clix-red/10 px-4 py-3 text-sm font-semibold text-clix-red">{error}</p>}
            <button
              disabled={bag.length === 0 || saving}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-clix-purple py-4 font-bold text-white disabled:opacity-50"
            >
              {saving && <Loader2 size={18} className="animate-spin" />}
              {saving ? 'Placing your order…' : 'Place order'}
            </button>
          </form>
      </div>
    </div>
  )
}
