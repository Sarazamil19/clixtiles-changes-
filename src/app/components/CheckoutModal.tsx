import { useState, type FormEvent } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { useStore } from '../store'
import { formatPrice } from '../data/products'
import { jordanCities } from '../data/content'
import { whatsappLink } from '../data/config'
import { orderMessage } from './BagDrawer'

type Payment = 'Cash on delivery' | 'CliQ'

/**
 * Simple checkout: collects delivery details and sends the order to the
 * Clix-Tiles WhatsApp. Payment is cash on delivery or CliQ — no card payments.
 */
export function CheckoutModal() {
  const { checkoutOpen, setCheckoutOpen, bag, subtotal, clearBag } = useStore()
  const [payment, setPayment] = useState<Payment>('Cash on delivery')
  const [sent, setSent] = useState(false)
  if (!checkoutOpen) return null

  const close = () => {
    setCheckoutOpen(false)
    setSent(false)
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const details = [
      `Name: ${f.get('name')}`,
      `Phone: ${f.get('phone')}`,
      `City: ${f.get('city')}`,
      `Address: ${f.get('address')}`,
      f.get('notes') ? `Notes: ${f.get('notes')}` : '',
      `Payment: ${payment}`,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(whatsappLink(`${orderMessage(bag, subtotal)}\n\n${details}`), '_blank', 'noopener')
    clearBag()
    setSent(true)
  }

  const field = 'w-full rounded-xl border border-clix-line bg-white px-4 py-3 text-base outline-none focus:border-clix-purple'

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center" role="dialog" aria-modal="true" aria-label="Checkout">
      <button className="absolute inset-0 bg-clix-ink/45" aria-label="Close checkout" onClick={close} />
      <div className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-clix-base p-5 md:max-w-[520px] md:rounded-3xl md:p-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold md:text-[28px]">{sent ? 'Order sent' : 'Checkout'}</h2>
          <button onClick={close} aria-label="Close">
            <X size={22} />
          </button>
        </div>

        {sent ? (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <CheckCircle2 size={48} className="text-clix-green" />
            <p className="text-lg font-bold">Thank you! Your order is on its way to us on WhatsApp.</p>
            <p className="text-sm text-clix-muted">We’ll confirm your order and delivery fee shortly. If you chose CliQ, we’ll send our CliQ alias with the confirmation.</p>
            <button onClick={close} className="mt-4 rounded-full bg-clix-purple px-8 py-3.5 font-bold text-white">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-5 space-y-3">
            <input name="name" required placeholder="Full name" className={field} autoComplete="name" />
            <input name="phone" required type="tel" placeholder="Phone number (07X XXX XXXX)" className={field} autoComplete="tel" />
            <select name="city" required defaultValue="Amman" className={field}>
              {jordanCities.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <input name="address" required placeholder="Area, street, building" className={field} autoComplete="street-address" />
            <textarea name="notes" placeholder="Notes (optional)" rows={2} className={field} />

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
            <button disabled={bag.length === 0} className="w-full rounded-full bg-clix-purple py-4 font-bold text-white disabled:opacity-50">
              Place order via WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
