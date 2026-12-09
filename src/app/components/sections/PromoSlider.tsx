import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ImageWithFallback } from '../figma/ImageWithFallback'
import { img, type ImageKey } from '../../data/images'
import { useStore, type Route } from '../../store'

/**
 * Offers slider under the hero: coloured text panel on the left, photo with a
 * round offer badge on the right (stacked on phones). Swipe, arrows or dots;
 * it moves on by itself every few seconds unless the visitor is interacting.
 */

type Tone = { panel: string; text: string; muted: string; dot: string; button: string }

const tones: Record<'purple' | 'orange' | 'green' | 'red' | 'grey', Tone> = {
  grey: { panel: 'bg-[#4a4745]', text: 'text-white', muted: 'text-white/90', dot: 'bg-clix-purple', button: 'bg-clix-orange text-white hover:brightness-95' },
  purple: { panel: 'bg-clix-purple', text: 'text-white', muted: 'text-white/85', dot: 'bg-clix-orange', button: 'bg-white text-clix-purple hover:bg-clix-base' },
  orange: { panel: 'bg-clix-orange', text: 'text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.18)]', muted: 'text-white', dot: 'bg-clix-purple', button: 'bg-white text-clix-orange hover:bg-clix-base [text-shadow:none]' },
  green: { panel: 'bg-clix-green', text: 'text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.18)]', muted: 'text-white', dot: 'bg-clix-purple', button: 'bg-white text-clix-purple hover:bg-clix-base [text-shadow:none]' },
  red: { panel: 'bg-clix-red', text: 'text-white', muted: 'text-white/85', dot: 'bg-clix-orange', button: 'bg-white text-clix-red hover:bg-clix-base' },
}

type Badge = {
  bg: string
  small?: string
  big: string
  under?: string
  strike?: string
  /** Smaller circle placed in a chosen empty spot of the photo (position + width classes) */
  spot?: string
}

type Slide = {
  tone: keyof typeof tones
  eyebrow: string
  title: string
  text: string
  fine?: string
  cta: string
  to: Route
  photo: ImageKey
  photoPosition?: string
  badge?: Badge
  inset?: ImageKey
}

const slides: Slide[] = [
  {
    tone: 'purple',
    eyebrow: 'Limited-time offer',
    title: 'The ready-made gift bundle',
    text: 'Our bestselling 105 Infinity Set plus Magnetic Base Plates — everything little builders need, in one gift.',
    fine: 'JD 59 instead of JD 64 · free delivery included',
    cta: 'Shop the bundle',
    to: { page: 'product', id: 'gift-bundle-105-plates' },
    photo: 'castlePlayroom',
    photoPosition: '50% 60%',
    badge: { bg: 'bg-white text-clix-purple', small: 'Gift bundle', big: 'JD 59', strike: 'JD 64' },
    inset: 'bundlePackshot',
  },
  {
    tone: 'grey',
    eyebrow: 'Limited-time offer',
    title: 'Free delivery on orders over JD 40',
    text: 'Fill your bag with JD 40 or more and we deliver for free — anywhere in Jordan, Aqaba included.',
    fine: 'Cash on delivery or CliQ',
    cta: 'Shop now',
    to: { page: 'shop' },
    photo: 'boyCarTrackWall',
    photoPosition: '50% 42%',
    // sits on the empty wall between the boy and the box
    badge: { bg: 'bg-white text-clix-purple', big: 'FREE', under: 'delivery over JD\u00a040', spot: 'top-[6%] left-[29%] w-[24%] md:top-[5%] md:w-[23%]' },
  },
  {
    tone: 'green',
    eyebrow: 'New in Clix',
    title: 'Build bigger with Base Plates',
    text: 'Big 30 × 30 cm magnetic plates for taller, steadier builds — in blue & green or crystal clear.',
    fine: 'Click with every Clix set',
    cta: 'Shop base plates',
    to: { page: 'shop', filter: 'plates' },
    photo: 'crystalPlatesLeaves',
    photoPosition: '50% 45%',
    badge: { bg: 'bg-clix-purple text-white', small: 'New', big: 'JD 15', strike: 'JD 25' },
  },
  {
    tone: 'red',
    eyebrow: 'The season for giving',
    title: 'Clix-Tiles Gift Guide',
    text: 'Gifts that grow with them — from first builders to little engineers, find the perfect set for every age.',
    cta: 'Find their perfect gift',
    to: { page: 'shop' },
    photo: 'unicornCastle',
    photoPosition: '50% 55%',
  },
]

const AUTO_MS = 6000

export function PromoSlider() {
  const { go } = useStore()
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const show = (i: number) => {
    const el = track.current
    if (!el) return
    const n = (i + slides.length) % slides.length
    el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' })
  }

  // Keep the dots in step with swiping
  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => setActive(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)))
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  // Move on by itself (not for visitors who prefer reduced motion)
  useEffect(() => {
    if (paused || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setTimeout(() => show(active + 1), AUTO_MS)
    return () => window.clearTimeout(t)
  }, [active, paused])

  return (
    <section
      className="mx-auto max-w-[1440px] px-5 pt-6 pb-10 md:px-12 md:pt-10 md:pb-16"
      aria-roledescription="carousel"
      aria-label="Offers"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onFocus={() => setPaused(true)}
    >
      <div className="relative overflow-hidden rounded-2xl md:rounded-3xl">
        <div ref={track} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto">
          {slides.map((s, i) => {
            const t = tones[s.tone]
            return (
              <article
                key={s.title}
                className="grid w-full shrink-0 snap-start md:grid-cols-[38%_62%]"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}: ${s.title}`}
              >
                {/* Text panel */}
                <div className={`${t.panel} ${t.text} order-2 flex flex-col justify-center px-6 pt-7 pb-14 md:order-1 md:min-h-[520px] md:px-12 md:py-14 lg:px-16`}>
                  <p className="flex items-center gap-3 text-[13px] font-bold md:text-[15px]">
                    <span className={`h-3 w-3 rotate-45 rounded-[2px] ${t.dot}`} />
                    {s.eyebrow}
                  </p>
                  <h2 className="mt-4 text-[28px] leading-[1.1] font-extrabold md:mt-6 md:text-[42px] lg:text-[48px]">{s.title}</h2>
                  <p className={`mt-3 text-[15px] leading-relaxed md:mt-5 md:text-lg ${t.muted}`}>{s.text}</p>
                  {s.fine && <p className={`mt-2 text-xs font-semibold md:text-[13px] ${t.muted}`}>{s.fine}</p>}
                  <div className="mt-6 md:mt-8">
                    <button onClick={() => go(s.to)} className={`rounded-full px-7 py-3.5 text-[15px] font-bold transition md:px-8 md:py-4 md:text-base ${t.button}`}>
                      {s.cta}
                    </button>
                  </div>
                </div>

                {/* Photo + offer badge */}
                <div className="relative order-1 aspect-[4/3] overflow-hidden md:order-2 md:aspect-auto">
                  <ImageWithFallback
                    src={img(s.photo)}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: s.photoPosition ?? 'center' }}
                  />
                  {s.badge && !s.badge.spot && (
                    <div
                      className={`${s.badge.bg} absolute top-1/2 left-[6%] flex aspect-square w-[42%] max-w-[300px] -translate-y-1/2 flex-col items-center justify-center rounded-full p-3 text-center shadow-xl md:left-[8%] md:w-[38%] md:max-w-[340px]`}
                    >
                      {s.badge.small && <span className="text-[11px] font-extrabold tracking-[0.18em] uppercase md:text-base">{s.badge.small}</span>}
                      <span className="text-[30px] leading-none font-extrabold md:text-[64px] lg:text-[76px]">{s.badge.big}</span>
                      {s.badge.strike && <span className="mt-1 text-sm font-bold line-through opacity-75 md:mt-2 md:text-2xl">{s.badge.strike}</span>}
                      {s.badge.under && <span className="mt-1 px-2 text-[10px] leading-tight font-bold md:mt-2 md:text-[17px]">{s.badge.under}</span>}
                    </div>
                  )}
                  {s.badge?.spot && (
                    <div className={`${s.badge.bg} ${s.badge.spot} absolute flex aspect-square max-w-[220px] flex-col items-center justify-center rounded-full p-1.5 text-center shadow-xl md:p-3`}>
                      <span className="text-[20px] leading-none font-extrabold md:text-[44px] lg:text-[52px]">{s.badge.big}</span>
                      {s.badge.under && <span className="mt-0.5 px-1 text-[8px] leading-tight font-bold md:mt-1.5 md:text-[13px]">{s.badge.under}</span>}
                    </div>
                  )}
                  {s.inset && (
                    <div className="absolute bottom-[6%] left-[36%] hidden aspect-square w-[20%] max-w-[170px] items-center justify-center overflow-hidden rounded-full border-[6px] border-white bg-white shadow-lg md:flex">
                      <ImageWithFallback src={img(s.inset)} alt="" className="h-[85%] w-[85%] object-contain" />
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {/* Arrows (computer) + dots, under the photo */}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 md:bottom-6 md:left-[69%]">
          <button onClick={() => show(active - 1)} aria-label="Previous offer" className="hidden h-10 w-10 items-center justify-center rounded-full bg-white/90 text-clix-purple shadow md:flex">
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-2 md:rounded-full md:bg-white/80 md:px-3 md:py-2.5">
            {slides.map((s, i) => (
              <button
                key={s.title}
                onClick={() => show(i)}
                aria-label={`Show offer ${i + 1}`}
                aria-current={i === active}
                className={`h-2.5 rounded-full transition-all ${i === active ? 'w-9 bg-clix-purple' : 'w-2.5 bg-clix-purple/35'}`}
              />
            ))}
          </div>
          <button onClick={() => show(active + 1)} aria-label="Next offer" className="hidden h-10 w-10 items-center justify-center rounded-full bg-white/90 text-clix-purple shadow md:flex">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
