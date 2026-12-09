import { Lock, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { img } from '../data/images'
import { formatPrice, products, savingOf } from '../data/products'
import { DEFAULT_DELIVERY_FEE, DELIVERY_FEES, FREE_DELIVERY_FROM, freeDeliveryApplies, whatsappLink } from '../data/config'
import { useStore } from '../store'
import { WhatsAppIcon } from './WhatsAppIcon'

export function orderMessage(lines: { product: { name: string; price: number }; qty: number }[], subtotal: number) {
  const items = lines.map((l) => `• ${l.qty} × ${l.product.name} — ${formatPrice(l.qty * l.product.price)}`).join('\n')
  return `Hi Clix-Tiles! I’d like to order:\n${items}\n\nSubtotal: ${formatPrice(subtotal)} (delivery added at checkout)`
}

export function BagDrawer() {
  const { bag, bagOpen, setBagOpen, setQty, removeFromBag, subtotal, bagCount, setCheckoutOpen, go, addToBag } = useStore()
  if (!bagOpen) return null
  const saved = bag.reduce((n, l) => n + savingOf(l.product) * l.qty, 0)
  // Sets that aren't in the bag yet
  const addOns = products.filter((p) => !bag.some((l) => l.product.id === p.id))
  const aqaba = DELIVERY_FEES.Aqaba
  const freeDelivery = freeDeliveryApplies(subtotal)
  const toFree = FREE_DELIVERY_FROM - subtotal

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your bag">
      <button className="absolute inset-0 bg-clix-ink/45" aria-label="Close bag" onClick={() => setBagOpen(false)} />

      <aside className="absolute inset-y-0 right-0 flex w-full flex-col bg-clix-base md:w-[480px]">
        <div className="flex items-center justify-between px-5 pt-6 pb-4 md:px-8 md:pt-7">
          <h2 className="text-[26px] font-bold md:text-[28px]">Bag ({bagCount})</h2>
          <button onClick={() => setBagOpen(false)} aria-label="Close bag">
            <X size={24} />
          </button>
        </div>

        {bag.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <ShoppingBag size={40} className="text-clix-purple" />
            <p className="text-lg font-bold">Your bag is empty</p>
            <p className="text-sm text-clix-muted">Find a set your little builder will love.</p>
            <button onClick={() => go({ page: 'shop' })} className="mt-2 rounded-full bg-clix-purple px-7 py-3.5 font-bold text-white">
              Shop all sets
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto">
            <ul className="px-5 md:px-8">
              {bag.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-4 border-b border-clix-line py-4 md:py-5">
                  <div className={`h-24 w-[84px] shrink-0 overflow-hidden rounded-xl md:h-28 md:w-24 ${product.packshot ? 'bg-white' : ''}`}>
                    <ImageWithFallback src={img(product.image)} alt={product.name} className={`h-full w-full ${product.packshot ? 'object-contain p-1.5' : 'object-cover'}`} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <p className="font-bold md:text-[17px]">{product.name}</p>
                      <p className="text-right whitespace-nowrap">
                        <span className={`block font-bold md:text-[17px] ${savingOf(product) ? 'text-clix-red' : ''}`}>{formatPrice(product.price * qty)}</span>
                        {savingOf(product) > 0 && <span className="text-xs text-clix-muted line-through">{formatPrice(product.compareAt! * qty)}</span>}
                      </p>
                    </div>
                    <p className="text-xs text-clix-muted md:text-sm">{product.meta.split(' · ')[0]}</p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center gap-3 rounded-full border border-clix-line bg-white px-3 py-1.5">
                        <button onClick={() => setQty(product.id, qty - 1)} aria-label="Decrease quantity">
                          <Minus size={14} />
                        </button>
                        <span className="w-4 text-center text-sm font-bold">{qty}</span>
                        <button onClick={() => setQty(product.id, qty + 1)} aria-label="Increase quantity">
                          <Plus size={14} />
                        </button>
                      </div>
                      <button onClick={() => removeFromBag(product.id)} className="text-xs text-clix-muted underline md:text-[13px]">
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {addOns.length > 0 && (
              <section className="px-5 pt-6 pb-6 md:px-8">
                <h3 className="text-base font-bold md:text-lg">You might also like</h3>
                <ul className="mt-3 space-y-2.5">
                  {addOns.map((p) => (
                    <li key={p.id} className="flex items-center gap-3 rounded-2xl bg-white p-2.5 pr-3">
                      <button onClick={() => go({ page: 'product', id: p.id })} className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl ${p.packshot ? 'bg-white' : 'bg-clix-base'}`} aria-label={`View ${p.name}`}>
                        <ImageWithFallback src={img(p.image)} alt={p.name} className={`h-full w-full ${p.packshot ? 'object-contain p-1' : 'object-cover'}`} />
                      </button>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold">{p.name}</p>
                        <p className="text-sm">
                          <span className={`font-bold ${savingOf(p) ? 'text-clix-red' : ''}`}>{formatPrice(p.price)}</span>
                          {savingOf(p) > 0 && <span className="ml-1.5 text-xs text-clix-muted line-through">{formatPrice(p.compareAt!)}</span>}
                        </p>
                      </div>
                      <button onClick={() => addToBag(p.id)} className="flex shrink-0 items-center gap-1 rounded-full border border-clix-purple px-3.5 py-2 text-sm font-bold text-clix-purple hover:bg-clix-purple hover:text-white">
                        <Plus size={15} /> Add
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            </div>

            <div className="space-y-2.5 rounded-t-3xl bg-white px-5 pt-5 pb-8 md:rounded-none md:px-8 md:pt-6">
              <Row label="Items" value={formatPrice(subtotal + saved)} />
              {saved > 0 && <Row label="You save" value={formatPrice(saved)} accent />}
              <Row label="Delivery" value={freeDelivery ? 'Free 🎉' : `${formatPrice(DEFAULT_DELIVERY_FEE)}${aqaba ? ` · Aqaba ${formatPrice(aqaba)}` : ''}`} accent={freeDelivery} />
              <div className="flex justify-between pt-1 text-lg font-bold md:text-[22px]">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {FREE_DELIVERY_FROM > 0 && (
                <div className="rounded-xl bg-clix-base px-3.5 py-2.5 text-[13px] font-semibold">
                  {freeDelivery ? (
                    <span>🎉 You’ve unlocked free delivery!</span>
                  ) : (
                    <span>
                      Add <span className="text-clix-purple">{formatPrice(toFree)}</span> more for free delivery 🚚
                    </span>
                  )}
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
                    <div className="h-full rounded-full bg-clix-purple transition-all" style={{ width: `${Math.min(100, (subtotal / FREE_DELIVERY_FROM) * 100)}%` }} />
                  </div>
                </div>
              )}
              {!freeDelivery && <p className="text-xs text-clix-muted">Delivery is added at checkout once you choose your city.</p>}
              <button
                onClick={() => {
                  setBagOpen(false)
                  setCheckoutOpen(true)
                }}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-clix-purple py-4 font-bold text-white hover:bg-clix-purple-dark"
              >
                <Lock size={18} /> Checkout
              </button>
              <a
                href={whatsappLink('Hi Clix-Tiles! I have a question about my order.')}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-clix-line bg-white py-3.5 font-bold"
              >
                <WhatsAppIcon /> Questions? Chat with us
              </a>
              <p className="pt-1 text-center text-xs text-clix-muted md:text-[13px]">Pay with cash on delivery or CliQ</p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

function Row({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex justify-between text-sm md:text-[15px]">
      <span className="text-clix-muted">{label}</span>
      <span className={`font-semibold ${accent ? 'text-clix-red' : ''}`}>{value}</span>
    </div>
  )
}
