import { ArrowRight, Banknote, Instagram, ShieldCheck, Truck } from 'lucide-react'
import { ProductCard } from '../components/ProductCard'
import { ImageWithFallback } from '../components/figma/ImageWithFallback'
import { products, type Product } from '../data/products'
import { img } from '../data/images'
import { INSTAGRAM_URL, whatsappLink } from '../data/config'
import { useStore, type ShopFilter } from '../store'

const tabs: { id: ShopFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'building', label: 'Building sets' },
  { id: 'ball-run', label: 'Ball run' },
  { id: 'car-track', label: 'Car track' },
  { id: 'mini', label: 'Mini sets' },
  { id: 'plates', label: 'Base plates' },
  { id: 'new', label: 'New' },
]

const matches = (p: Product, f: ShopFilter) =>
  f === 'all' || (f === 'building' && p.category === 'building') || (f === 'mini' && p.category === 'mini') || (f === 'plates' && p.category === 'plates') || p.tags.includes(f as never)

const wrap = 'mx-auto max-w-[1440px] px-5 md:px-12'

export function ShopPage() {
  const { route, go } = useStore()
  const filter: ShopFilter = route.page === 'shop' && route.filter ? route.filter : 'all'
  const list = products.filter((p) => matches(p, filter))
  const sets = list.filter((p) => p.category === 'building')
  const minis = list.filter((p) => p.category === 'mini')
  const plates = list.filter((p) => p.category === 'plates')

  return (
    <>
      <section className={`${wrap} pt-8 pb-2 md:pt-[88px] md:pb-14 md:text-center`}>
        <h1 className="text-[44px] leading-none font-bold md:text-[96px]">Shop</h1>
        <p className="mt-2 text-[15px] text-clix-muted md:mt-6 md:text-[19px]">Magnetic tiles where learning meets play.</p>
        <div className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:mt-8 md:justify-center md:px-0">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => go({ page: 'shop', filter: t.id })}
              className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold md:px-5 md:py-2.5 md:text-[15px] ${filter === t.id ? 'bg-clix-purple text-white' : 'bg-white text-clix-ink'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      {sets.length > 0 && (
        <section className={`${wrap} pt-8 md:pt-10`}>
          <Head title="Building sets" count={sets.length} />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {sets.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className={`${wrap} pt-8 md:pt-[72px]`}>
        <ul className="flex flex-col gap-4 rounded-2xl bg-white p-5 md:flex-row md:p-8">
          {[
            [Truck, 'Fast delivery across Jordan', '1–3 days to your door', 'bg-clix-green'],
            [Banknote, 'Cash on delivery or CliQ', 'Pay on arrival or by CliQ transfer', 'bg-clix-orange'],
            [ShieldCheck, 'Certified safe', 'ASTM, EN71 & AS/NZS tested', 'bg-clix-purple'],
          ].map(([Icon, a, b, bg]) => {
            const I = Icon as typeof Truck
            return (
              <li key={a as string} className="flex flex-1 items-center gap-3.5">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white md:h-12 md:w-12 ${bg}`}>
                  <I size={20} />
                </span>
                <span>
                  <span className="block text-sm font-bold md:text-base">{a as string}</span>
                  <span className="block text-xs text-clix-muted md:text-sm">{b as string}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      {minis.length > 0 && (
        <section className={`${wrap} pt-8 md:pt-[72px]`}>
          <Head title="Mini sets" count={minis.length} />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {minis.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="relative col-span-2 aspect-[35/24] overflow-hidden rounded-2xl md:col-span-1 md:aspect-auto">
              <ImageWithFallback src={img('fairyCastle')} alt="Mix and match your own collection" className="absolute inset-0 h-full w-full object-cover" />
              <span className="absolute inset-0 bg-[#3d3631]/35" />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-white">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white md:h-16 md:w-16">
                  <Instagram size={22} className="text-clix-purple" />
                </span>
                <span className="text-lg leading-tight font-bold md:text-[30px]">Mix & match your own collection</span>
                <span className="hidden text-[15px] opacity-90 md:block">Every Clix set clicks with every other.</span>
              </span>
            </a>
          </div>
        </section>
      )}

      {plates.length > 0 && (
        <section className={`${wrap} pt-8 md:pt-[72px]`}>
          <Head title="Base plates" count={plates.length} />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {plates.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className={`${wrap} grid gap-3 pt-8 pb-12 md:grid-cols-2 md:gap-4 md:pt-[72px] md:pb-28`}>
        {[
          ['How to order', 'Order online, or message us on WhatsApp and we’ll handle the rest.', 'How to order', 'Hi Clix-Tiles! How do I place an order?'],
          ['Not sure which set?', 'Tell us your child’s age and we’ll recommend the perfect start.', 'Contact us', 'Hi Clix-Tiles! Can you help me choose a set? My child is … years old.'],
        ].map(([h, b, cta, msg]) => (
          <div key={h} className="rounded-2xl bg-white p-6 md:p-10">
            <h2 className="text-xl font-bold md:text-[28px]">{h}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-clix-muted md:mt-3.5 md:text-base">{b}</p>
            <a href={whatsappLink(msg)} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full border-[1.5px] border-clix-ink px-5 py-2.5 text-sm font-bold">
              {cta} <ArrowRight size={16} />
            </a>
          </div>
        ))}
      </section>
    </>
  )
}

function Head({ title, count }: { title: string; count: number }) {
  return (
    <div className="mb-4 flex items-end justify-between md:mb-7">
      <h2 className="text-[22px] font-bold md:text-4xl">{title}</h2>
      <span className="text-xs text-clix-muted md:text-[15px]">
        {count} {count === 1 ? 'product' : 'products'}
      </span>
    </div>
  )
}
