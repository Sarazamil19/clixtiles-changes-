import { useRef } from 'react'
import { ArrowLeft, ArrowRight, Baby, CaseSensitive, Instagram, Leaf, Magnet, Palette, Play, ShieldCheck } from 'lucide-react'
import { ImageWithFallback } from '../figma/ImageWithFallback'
import { ProductCard } from '../ProductCard'
import { SectionHead } from './SectionHead'
import { img } from '../../data/images'
import { products } from '../../data/products'
import { categories, gallery, reels, safetyPoints, whatsNew } from '../../data/content'
import { INSTAGRAM_URL } from '../../data/config'
import { useStore } from '../../store'

const wrap = 'mx-auto max-w-[1440px] px-5 md:px-12'
/** Horizontal swipe row on mobile, grid on desktop */
const swipe = 'no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:gap-4 md:overflow-visible md:px-0'

const trust = [
  { icon: Leaf, color: 'bg-clix-green', text: 'Non-toxic & BPA-free' },
  { icon: ShieldCheck, color: 'bg-clix-purple', text: 'Welded & riveted' },
  { icon: CaseSensitive, color: 'bg-clix-orange', text: 'Letters & numbers' },
  { icon: Baby, color: 'bg-clix-red', text: 'Ages 3+' },
]

/* ---------------- Gift bundle banner (limited offer) ---------------- */

export const GIFT_BUNDLE_ID = 'gift-bundle-105-plates'

export function GiftBundleBanner() {
  const { go } = useStore()
  return (
    <section className={`${wrap} pt-6 pb-10 md:pt-10 md:pb-16`}>
      <button
        onClick={() => go({ page: 'product', id: GIFT_BUNDLE_ID })}
        className="block w-full overflow-hidden rounded-2xl text-left shadow-sm transition hover:shadow-md md:rounded-3xl"
        aria-label="Gift bundle: 105 Infinity Set plus Base Plates for JD 59 instead of JD 64 — shop the bundle"
      >
        <picture>
          <source media="(min-width: 768px)" srcSet={img('bundleBannerDesktop')} />
          <img src={img('bundleBannerMobile')} alt="Gift bundle: 105 Infinity Set + Base Plates — JD 59 instead of JD 64, free delivery included" className="block h-auto w-full" />
        </picture>
      </button>
    </section>
  )
}

export function Intro() {
  return (
    <section className={`${wrap} py-12 text-center md:py-28`}>
      <p className="mx-auto max-w-[1040px] text-xl leading-[1.4] font-medium tracking-tight md:text-[40px] md:leading-[1.3]">
        Premium magnetic tiles, designed by a mom for the builders of tomorrow — safe, durable and made for hours of screen-free play.
      </p>
      {/* One horizontal row of 4 — never wraps */}
      <ul className="mx-auto mt-8 grid max-w-[880px] grid-cols-4 gap-2 md:mt-12 md:gap-8">
        {trust.map(({ icon: Icon, color, text }) => (
          <li key={text} className="flex flex-col items-center gap-2 md:gap-3">
            <span className={`flex h-11 w-11 items-center justify-center rounded-full text-white md:h-16 md:w-16 ${color}`}>
              <Icon className="h-5 w-5 md:h-7 md:w-7" strokeWidth={2.2} />
            </span>
            <span className="text-[11px] leading-tight font-semibold text-clix-ink md:text-[15px]">{text}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Categories() {
  const { go } = useStore()
  return (
    <section className={`${wrap} pb-12 md:pb-28`}>
      <SectionHead title="Shop by category" action="View all" onAction={() => go({ page: 'shop' })} />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {categories.map((c) => (
          <button key={c.name} onClick={() => go({ page: 'shop', filter: c.filter })} className="group text-left">
            <div className="aspect-[2/3] overflow-hidden rounded-2xl">
              <ImageWithFallback src={img(c.image)} alt={c.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
            </div>
            <div className="mt-2.5 flex items-center justify-between md:mt-3.5">
              <span className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full md:h-2.5 md:w-2.5 ${c.dot}`} />
                <span className="text-[15px] font-bold md:text-[21px]">{c.name}</span>
                <span className="hidden text-sm text-clix-muted md:inline">{c.note}</span>
              </span>
              <ArrowRight size={20} className="hidden md:block" />
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

export function Bestsellers() {
  const { go } = useStore()
  const sets = products.filter((p) => p.category === 'building')
  const minis = products.filter((p) => p.category === 'mini')
  const plates = products.filter((p) => p.category === 'plates')
  return (
    <section className={`${wrap} pb-12 md:pb-28`}>
      <SectionHead title="Our bestsellers" action="Shop all" onAction={() => go({ page: 'shop' })} />
      <div className={`${swipe} md:grid-cols-3`}>
        {sets.map((p) => (
          <ProductCard key={p.id} product={p} className="w-[240px] shrink-0 snap-start md:w-auto" />
        ))}
      </div>

      <div className="mt-8 md:mt-12">
        <h3 className="text-xl font-bold md:text-[28px]">Mini sets</h3>
        <p className="mt-1 hidden text-base text-clix-muted md:block">50-piece themed tins — perfect for travel, gifts and little hands.</p>
        <div className="mt-4 grid grid-cols-2 gap-3 md:mt-6 md:gap-4">
          {minis.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      {plates.length > 0 && (
        <div className="mt-8 md:mt-12">
          <h3 className="text-xl font-bold md:text-[28px]">Base plates</h3>
          <p className="mt-1 hidden text-base text-clix-muted md:block">Big 30 cm plates for taller, steadier builds — they click with every set.</p>
          <div className="mt-4 grid grid-cols-2 gap-3 md:mt-6 md:gap-4">
            {plates.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

/* ---------------- Built to last: floating tile + feature slider ---------------- */

const features = [
  { icon: Magnet, color: 'bg-clix-purple', title: 'Strong magnets', text: 'Powerful magnets hold tall, big builds together.' },
  { icon: ShieldCheck, color: 'bg-clix-green', title: 'Welded & riveted', text: 'Every magnet is sealed inside, so little hands stay safe.' },
  { icon: Leaf, color: 'bg-clix-orange', title: 'Non-toxic & BPA-free', text: 'Food-grade plastic, tested to international toy standards.' },
  { icon: Palette, color: 'bg-clix-red', title: 'Bright, clear colours', text: 'See-through tiles that glow when the light shines through.' },
  { icon: CaseSensitive, color: 'bg-clix-purple', title: 'Letters & numbers', text: 'Build words and sums — learning while they play.' },
  { icon: Baby, color: 'bg-clix-green', title: 'Ages 3+', text: 'Easy to click together, with room to grow for years.' },
]

export function BuiltToLast() {
  const row = useRef<HTMLDivElement>(null)
  const slide = (dir: 1 | -1) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: 'smooth' })

  return (
    <section className="overflow-hidden bg-white py-14 md:py-24">
      <div className={`${wrap} text-center`}>
        <h2 className="text-[30px] leading-tight font-bold tracking-tight md:text-[52px]">Magnetic tiles, built to last</h2>
        <p className="mx-auto mt-3 max-w-[620px] text-[15px] leading-relaxed text-clix-muted md:mt-4 md:text-lg">
          Made for years of play — every Clix tile is crafted from safe, sturdy materials with its magnets sealed tight inside.
        </p>

        {/* The tile, turned on its corner, floating gently */}
        <div className="mx-auto my-10 flex h-[260px] w-[260px] items-center justify-center md:my-16 md:h-[380px] md:w-[380px]">
          <div className="animate-float">
            <img
              src={img('tileBigSquare')}
              alt="A purple Clix-Tiles magnetic square tile"
              className="h-[184px] w-[184px] rotate-45 drop-shadow-[0_24px_30px_rgba(149,128,186,0.35)] md:h-[270px] md:w-[270px]"
            />
          </div>
        </div>
      </div>

      <div className={wrap}>
        <div className="mb-4 hidden justify-end gap-2 md:flex">
          <button onClick={() => slide(-1)} aria-label="Previous" className="flex h-11 w-11 items-center justify-center rounded-full border border-clix-line hover:bg-clix-base">
            <ArrowLeft size={18} />
          </button>
          <button onClick={() => slide(1)} aria-label="Next" className="flex h-11 w-11 items-center justify-center rounded-full border border-clix-line hover:bg-clix-base">
            <ArrowRight size={18} />
          </button>
        </div>
        <div ref={row} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 md:mx-0 md:gap-6 md:px-0">
          {features.map(({ icon: Icon, color, title, text }) => (
            <article key={title} className="w-[72%] shrink-0 snap-start rounded-3xl bg-clix-base p-6 sm:w-[44%] md:w-[calc((100%-48px)/3)] md:p-8">
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white md:h-14 md:w-14 ${color}`}>
                <Icon size={24} strokeWidth={2.2} />
              </span>
              <h3 className="mt-5 text-xl font-bold md:text-2xl">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-clix-muted md:text-base">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function WhatsNew() {
  return (
    <section className={`${wrap} pb-12 md:pb-28`}>
      <SectionHead title="What’s new in the collection" eyebrow="New in Clix" />
      <div className={`${swipe} md:grid-cols-4`}>
        {whatsNew.map((n) => (
          <div key={n.title} className="w-[260px] shrink-0 snap-start md:w-auto">
            <div className="aspect-square overflow-hidden rounded-2xl bg-white">
              <ImageWithFallback src={img(n.image)} alt={n.title} className="h-full w-full object-cover" />
            </div>
            <p className="mt-3 flex items-center gap-2 text-[15px] font-bold md:text-xl">
              <span className={`h-2 w-2 rounded-full md:h-2.5 md:w-2.5 ${n.dot}`} />
              {n.title}
            </p>
            <p className="mt-1 hidden text-[15px] text-clix-muted md:block">{n.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Reels() {
  return (
    <section className="bg-white py-10 md:py-[104px]">
      <div className={wrap}>
        <SectionHead
          title="Real kids. Real builds."
          eyebrow="Play in motion"
          right={
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hidden items-center gap-2 text-[15px] font-bold text-clix-purple md:flex">
              <Instagram size={20} /> More on @clixtiles
            </a>
          }
        />
        <p className="-mt-3 mb-5 text-sm text-clix-muted md:-mt-5 md:mb-10 md:text-[17px]">Our latest reels — tap any one to watch on Instagram.</p>
        <div className={`${swipe} md:grid-cols-4`}>
          {reels.map((r) => (
            <a key={r.url} href={r.url} target="_blank" rel="noreferrer" className="group relative block aspect-[9/16] w-[200px] shrink-0 snap-start overflow-hidden rounded-2xl md:w-auto">
              <ImageWithFallback src={img(r.image)} alt={r.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
              <span className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-[#3d3631]/75" />
              <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-[#3d3631]/45 px-2.5 py-1 text-[11px] font-bold text-white md:top-4 md:left-4 md:text-xs">
                <Instagram size={12} /> Reel
              </span>
              <span className="absolute top-1/2 left-1/2 flex h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 md:h-16 md:w-16">
                <Play size={20} className="text-clix-purple" fill="currentColor" />
              </span>
              <span className="absolute bottom-4 left-4 text-base font-bold text-white md:bottom-6 md:left-5 md:text-[19px]">{r.title}</span>
            </a>
          ))}
        </div>
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="mt-5 flex items-center gap-2 text-[13px] font-bold text-clix-purple md:hidden">
          <Instagram size={16} /> Watch more on @clixtiles
        </a>
      </div>
    </section>
  )
}

export function Safety() {
  return (
    <section id="safety" className={`${wrap} grid items-center gap-6 py-12 md:grid-cols-[620px_1fr] md:gap-24 md:py-28`}>
      <div className="aspect-[7/8] overflow-hidden rounded-2xl md:aspect-[620/720]">
        <ImageWithFallback src={img('boyCarTrack')} alt="A boy playing with the Clix-Tiles car track" className="h-full w-full object-cover" />
      </div>
      <div>
        <p className="eyebrow">Why Clix-Tiles</p>
        <h2 className="mt-3 text-[32px] leading-[1.05] font-bold md:mt-7 md:text-[56px]">
          Smart design.
          <br />
          Safe play.
        </h2>
        <ul className="mt-5 md:mt-7">
          {safetyPoints.map((s) => (
            <li key={s.text} className="flex items-center gap-3 border-t border-clix-line py-3.5 text-[15px] font-semibold md:gap-4 md:py-[18px] md:text-lg">
              <span className={`h-2 w-2 shrink-0 rounded-full md:h-2.5 md:w-2.5 ${s.dot}`} />
              {s.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Story() {
  const { go } = useStore()
  return (
    <section id="our-story" className="bg-white">
      <div className={`${wrap} grid items-center gap-6 py-10 md:grid-cols-[520px_1fr] md:gap-24 md:py-28`}>
        <div className="order-2 md:order-1">
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 text-[32px] leading-[1.05] font-bold md:mt-6 md:text-[56px]">
            Made by a mom,
            <br />
            loved by families.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-clix-muted md:mt-6 md:text-lg">
            Clixtiles began with a simple wish — as a mother, I wanted the very best for my children. I was looking for a toy that was safe, durable and inspiring, but couldn’t find one that met my expectations. So I created Clixtiles with the same quality, care and safety I would choose for my own family — helping children learn, imagine and grow through meaningful play.
          </p>
          <button onClick={() => go({ page: 'shop' })} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-clix-purple px-7 py-4 font-bold text-white md:w-auto">
            Shop the collection <ArrowRight size={18} />
          </button>
        </div>
        <div className="order-1 aspect-[35/26] overflow-hidden rounded-2xl md:order-2 md:aspect-[728/560]">
          <ImageWithFallback src={img('archTableGirl')} alt="A girl building a rainbow arch at a table" className="h-full w-full object-cover" />
        </div>
      </div>
    </section>
  )
}

export function Gallery() {
  return (
    <section className={`${wrap} py-12 md:py-28`}>
      <SectionHead
        title="Built by you"
        right={
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[13px] font-bold text-clix-purple md:text-[15px]">
            <Instagram size={18} /> <span className="hidden md:inline">Share yours with</span> #clixtiles
          </a>
        }
      />
      <div className="grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
        {gallery.map((g) => (
          <div key={g} className="aspect-square overflow-hidden rounded-xl">
            <ImageWithFallback src={img(g)} alt="A Clix-Tiles build" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  )
}
