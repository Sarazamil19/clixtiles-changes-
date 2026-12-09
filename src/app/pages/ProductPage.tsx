import { useEffect, useRef, useState } from 'react'
import { Banknote, ChevronLeft, Heart, Minus, Plus, ShieldCheck, Truck } from 'lucide-react'
import { ImageWithFallback } from '../components/figma/ImageWithFallback'
import { ProductCard } from '../components/ProductCard'
import { Price } from '../components/Price'
import { formatPrice, getProduct, products } from '../data/products'
import { img, showWhole, type ImageKey } from '../data/images'
import { DEFAULT_DELIVERY_FEE, DELIVERY_FEES, FREE_DELIVERY_FROM } from '../data/config'
import { useStore } from '../store'
import { track } from '../data/pixel'

const wrap = 'mx-auto max-w-[1440px] px-5 md:px-12'
const factColors = ['text-clix-purple', 'text-clix-green', 'text-clix-orange', 'text-clix-red']

export function ProductPage({ id }: { id: string }) {
  const { go, addToBag, buyNow } = useStore()
  const product = getProduct(id)
  const [qty, setQty] = useState(1)
  const [slide, setSlide] = useState(0)
  const slider = useRef<HTMLDivElement>(null)

  // Meta Pixel: someone looked at this product
  useEffect(() => {
    if (product) track('ViewContent', { content_ids: [product.id], content_name: product.name, content_type: 'product', value: product.price, currency: 'JOD' })
  }, [product])

  if (!product) {
    return (
      <div className={`${wrap} py-24 text-center`}>
        <p className="text-lg font-bold">This set couldn’t be found.</p>
        <button onClick={() => go({ page: 'shop' })} className="mt-4 rounded-full bg-clix-purple px-6 py-3 font-bold text-white">
          Back to shop
        </button>
      </div>
    )
  }

  const related = products.filter((p) => p.id !== product.id).slice(0, 3)
  /** Packshots, charts and posts are shown whole on white; lifestyle photos fill the frame. */
  const isPack = (i: number, g: ImageKey = product.gallery[i]) => showWhole(g) || (i === 0 && product.packshot)

  const goToSlide = (i: number) => {
    setSlide(i)
    slider.current?.children[i]?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
  }

  return (
    <>
      <section className="md:mx-auto md:grid md:max-w-[1440px] md:grid-cols-[820px_1fr] md:gap-16 md:px-12 md:pt-8 md:pb-[104px]">
        {/* Mobile slider */}
        <div className="relative md:hidden">
          <div
            ref={slider}
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
            onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          >
            {product.gallery.map((g, i) => (
              <div key={g} className={`aspect-[39/42] w-full shrink-0 snap-start ${isPack(i) ? 'bg-white' : ''}`}>
                <ImageWithFallback src={img(g)} alt={product.name} className={`h-full w-full ${isPack(i) ? 'object-contain' : 'object-cover'}`} />
              </div>
            ))}
          </div>
          <button onClick={() => go({ page: 'shop' })} className="absolute top-3.5 left-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-clix-base" aria-label="Back to shop">
            <ChevronLeft size={18} />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {product.gallery.map((g, i) => (
              <span key={g} className={`h-[7px] rounded-full transition-all ${i === slide ? 'w-5 bg-clix-purple' : 'w-[7px] bg-clix-line'}`} />
            ))}
          </div>
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-5 pt-3 md:hidden">
          {product.gallery.map((g, i) => (
            <button key={g} onClick={() => goToSlide(i)} className={`h-16 w-16 shrink-0 overflow-hidden rounded-[10px] border-2 ${i === slide ? 'border-clix-purple' : 'border-transparent'} ${isPack(i) ? 'bg-white' : ''}`}>
              <ImageWithFallback src={img(g)} alt="" className={`h-full w-full ${isPack(i) ? 'object-contain' : 'object-cover'}`} />
            </button>
          ))}
        </div>

        {/* Desktop gallery */}
        <div className="hidden flex-col gap-3 md:flex">
          {product.gallery.map((g, i) =>
            i === 0 ? (
              <div key={g} className={`aspect-[820/700] overflow-hidden rounded-2xl ${isPack(0) ? 'bg-white' : ''}`}>
                <ImageWithFallback src={img(g)} alt={product.name} className={`h-full w-full ${isPack(0) ? 'object-contain p-10' : 'object-cover'}`} />
              </div>
            ) : null,
          )}
          <div className="grid grid-cols-2 gap-3">
            {product.gallery.slice(1).map((g) => (
              <div key={g} className={`aspect-[404/480] overflow-hidden rounded-2xl ${showWhole(g) ? 'bg-white' : ''}`}>
                <ImageWithFallback src={img(g)} alt={product.name} className={`h-full w-full ${showWhole(g) ? 'object-contain' : 'object-cover'}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Buy box */}
        <div className="px-5 pt-5 md:sticky md:top-28 md:self-start md:px-0 md:pt-0">
          <p className="text-xs text-clix-muted md:text-sm">
            <button onClick={() => go({ page: 'shop' })}>Shop</button> / {product.category === 'mini' ? 'Mini sets' : product.category === 'plates' ? 'Base plates' : 'Building sets'}
          </p>
          <h1 className="mt-2 text-[30px] leading-tight font-bold md:mt-6 md:text-[46px]">{product.name}</h1>
          <div className="mt-2 md:mt-4">
            <Price product={product} size="page" />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-clix-muted md:mt-6 md:text-base">{product.description}</p>

          <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-4 md:mt-6">
            {product.facts.map((f, i) => (
              <div key={f.label} className="rounded-xl bg-white px-2 py-2.5 text-center md:py-3.5">
                <p className={`text-xl font-extrabold md:text-[22px] ${factColors[i % 4]}`}>{f.value}</p>
                <p className="text-[11px] text-clix-muted md:text-xs">{f.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2 md:mt-6 md:gap-2.5">
            <div className="flex h-[52px] items-center gap-3.5 rounded-full border border-clix-line bg-white px-3.5 md:h-[58px] md:gap-[18px] md:px-[18px]">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus size={16} />
              </button>
              <span className="w-4 text-center font-bold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                <Plus size={16} />
              </button>
            </div>
            <button onClick={() => addToBag(product.id, qty)} className="h-[52px] flex-1 rounded-full bg-clix-purple font-bold text-white hover:bg-clix-purple-dark md:h-[58px]">
              Add to bag · {formatPrice(product.price * qty)}
            </button>
            <button className="hidden h-[58px] w-[58px] items-center justify-center rounded-full border border-clix-line bg-white md:flex" aria-label="Save to wishlist">
              <Heart size={20} className="text-clix-red" />
            </button>
          </div>
          <button
            onClick={() => buyNow(product.id, qty)}
            className="mt-2.5 h-[52px] w-full rounded-full bg-clix-ink font-bold text-white hover:opacity-90 md:h-14"
          >
            Buy now
          </button>

          <ul className="mt-5 space-y-3 rounded-2xl bg-white p-4 text-[13px] font-semibold md:mt-6 md:p-5 md:text-sm">
            <li className="flex items-center gap-3">
              <Truck size={18} className="text-clix-purple" /> {FREE_DELIVERY_FROM > 0 ? `Free delivery on orders over ${formatPrice(FREE_DELIVERY_FROM)} · limited offer` : `Delivery across Jordan · 1–3 days · from ${formatPrice(DEFAULT_DELIVERY_FEE)}`}
            </li>
            <li className="flex items-center gap-3">
              <Banknote size={18} className="text-clix-purple" /> Pay by cash on delivery or CliQ
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck size={18} className="text-clix-purple" /> Non-toxic, BPA-free · ASTM & EN71 tested
            </li>
          </ul>

          <div className="mt-5 md:mt-6">
            {[
              ['What’s inside', product.inside],
              ['Safety & materials', '100% non-toxic, BPA-free, food-grade ABS plastic. Magnets are sealed with ultrasonic welding and secured with rivets. Tested to ASTM F963-17, EN71 and AS/NZS ISO 8124. Suitable for ages 3+.'],
              ['Delivery & payment', `We deliver across Jordan in 1–3 days. Delivery is ${formatPrice(DEFAULT_DELIVERY_FEE)}${DELIVERY_FEES.Aqaba ? ` (${formatPrice(DELIVERY_FEES.Aqaba)} to Aqaba)` : ''} and is added at checkout${FREE_DELIVERY_FROM > 0 ? ` — free on orders over ${formatPrice(FREE_DELIVERY_FROM)} (limited offer)` : ''}. Pay by cash on delivery or CliQ.`],
              ['How to order', 'Tap “Add to bag” and check out, or “Buy now” to go straight to checkout. Choose cash on delivery or CliQ — we’ll contact you to arrange delivery.'],
            ].map(([t, body], i) => (
              <details key={t} open={i === 0} className="group border-t border-clix-line py-4 md:py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-bold md:text-base">
                  {t}
                  <Plus size={18} className="transition group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-[13px] leading-relaxed text-clix-muted md:text-[15px]">{body}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} pt-8 pb-12 md:pt-0 md:pb-28`}>
        <h2 className="mb-4 text-[22px] font-bold md:mb-7 md:text-[40px]">Complete the collection</h2>
        <div className="no-scrollbar -mx-5 flex snap-x gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} className="w-[200px] shrink-0 snap-start md:w-auto" />
          ))}
        </div>
      </section>
    </>
  )
}
