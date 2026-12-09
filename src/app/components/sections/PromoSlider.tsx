import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ImageWithFallback } from '../figma/ImageWithFallback'
import { img, type ImageKey } from '../../data/images'
import { useStore, type Route } from '../../store'

/**
 * Offers slider under the hero.
 * Computer: coloured text panel (left) + photo (right).
 * Phone: photo on top, panel underneath.
 * Each offer has a round price circle: on computers it sits in the panel next to the
 * button (or in an empty corner of the photo), on phones it sits where the photo
 * meets the panel. Swipe, arrows or dots; moves on by itself every 6 seconds.
 *
 * To change wording or prices, edit the `slides` list below (text between the quotes only).
 */

const GREY = '#4a4745'
const YELLOW = '#faae46'
const RED = '#e93d56'
const PURPLE = '#9580ba'
const WHITE = '#ffffff'

type Circle = {
  bg: string
  border: string
  label: string // small line on top
  big: string // main line — sits in the exact centre
  below: string // small line underneath
  labelColor: string
  bigColor: string
  belowColor: string
  /** cross out the line underneath (old price) */
  strike?: boolean
  /** computer: 'panel' = next to the button, 'photo' = top-right corner of the photo */
  desktop: 'panel' | 'photo'
}

type Slide = {
  panel: string
  eyebrow: string
  eyebrowColor: string
  diamond: string
  title: string
  titleColor: string
  text: string
  textColor: string
  fine?: string
  fineColor?: string
  cta: string
  ctaBg: string
  ctaColor: string
  to: Route
  photos: ImageKey[] // one photo, or two shown side by side
  photoPosition?: string
  /** show the whole photo on white instead of filling the space */
  contain?: boolean
  circle?: Circle
}

const slides: Slide[] = [
  {
    panel: WHITE,
    eyebrow: 'Limited-time offer',
    eyebrowColor: RED,
    diamond: YELLOW,
    title: 'The ready-made gift bundle',
    titleColor: YELLOW,
    text: 'Our bestselling 105 Infinity Set plus Magnetic Base Plates — everything little builders need, in one gift.',
    textColor: GREY,
    fine: '59 JD instead of 64 JD · free delivery included',
    fineColor: RED,
    cta: 'Shop the bundle',
    ctaBg: YELLOW,
    ctaColor: WHITE,
    to: { page: 'product', id: 'gift-bundle-105-plates' },
    photos: ['bundlePedestal'],
    photoPosition: '50% 0%',
    circle: {
      bg: WHITE, border: YELLOW,
      label: 'Gift bundle', big: '59 JD', below: '64 JD', strike: true,
      labelColor: GREY, bigColor: RED, belowColor: GREY,
      desktop: 'photo',
    },
  },
  {
    panel: WHITE,
    eyebrow: 'Limited-time offer',
    eyebrowColor: GREY,
    diamond: YELLOW,
    title: 'Free delivery on orders over 40 JD',
    titleColor: GREY,
    text: 'Fill your bag with 40 JD or more and we deliver for free — anywhere in Jordan, Aqaba included.',
    textColor: GREY,
    fine: 'Cash on delivery or CliQ',
    fineColor: GREY,
    cta: 'Shop now',
    ctaBg: YELLOW,
    ctaColor: WHITE,
    to: { page: 'shop' },
    photos: ['boyCarTrackWall'],
    photoPosition: '50% 42%',
    circle: {
      bg: GREY, border: YELLOW,
      label: 'Delivery', big: 'FREE', below: 'over 40 JD',
      labelColor: WHITE, bigColor: WHITE, belowColor: YELLOW,
      desktop: 'panel',
    },
  },
  {
    panel: PURPLE,
    eyebrow: 'New in Clix',
    eyebrowColor: WHITE,
    diamond: YELLOW,
    title: 'Build bigger with Base Plates',
    titleColor: WHITE,
    text: 'Big 30 × 30 cm magnetic plates for taller, steadier builds — in blue & green or crystal clear.',
    textColor: WHITE,
    fine: 'Click with every Clix set',
    fineColor: WHITE,
    cta: 'Shop base plates',
    ctaBg: WHITE,
    ctaColor: PURPLE,
    to: { page: 'shop', filter: 'plates' },
    photos: ['basePlatesCastleClean'],
    contain: true,
    circle: {
      bg: WHITE, border: WHITE,
      label: 'New', big: '15 JD', below: '25 JD', strike: true,
      labelColor: PURPLE, bigColor: PURPLE, belowColor: RED,
      desktop: 'panel',
    },
  },
  {
    panel: RED,
    eyebrow: 'On sale',
    eyebrowColor: WHITE,
    diamond: YELLOW,
    title: 'The perfect gift choice',
    titleColor: WHITE,
    text: 'Our 50-piece Mini Sets — Countryside Farm and Fairy Tale — in a handy travel tin. Small in size, big on play.',
    textColor: WHITE,
    fine: '19 JD each instead of 29 JD',
    fineColor: WHITE,
    cta: 'Shop mini sets',
    ctaBg: WHITE,
    ctaColor: RED,
    to: { page: 'shop', filter: 'mini' },
    photos: ['miniFarmBag', 'miniFairyBag'],
    photoPosition: '50% 40%',
    circle: {
      bg: WHITE, border: RED,
      label: 'Sale', big: '19 JD', below: '29 JD', strike: true,
      labelColor: RED, bigColor: RED, belowColor: PURPLE,
      desktop: 'panel',
    },
  },
]

const AUTO_MS = 6000

/** Price circle: the big line sits in the exact centre, the small lines close above and below */
function PriceCircle({ c, className }: { c: Circle; className: string }) {
  return (
    <div
      className={`absolute aspect-square grid-rows-[1fr_auto_1fr] justify-items-center gap-y-[3px] rounded-full border-4 text-center shadow-xl md:border-[5px] ${className}`}
      style={{ background: c.bg, borderColor: c.border }}
      aria-hidden="true"
    >
      <span className="self-end text-[9px] leading-none font-extrabold tracking-[0.12em] uppercase md:text-xs" style={{ color: c.labelColor }}>
        {c.label}
      </span>
      <span className="text-[26px] leading-none font-extrabold md:text-[40px]" style={{ color: c.bigColor }}>
        {c.big}
      </span>
      <span
        className={`self-start leading-none font-bold ${c.strike ? 'text-[15px] line-through md:text-[22px]' : 'text-[12px] md:text-[16px]'}`}
        style={{ color: c.belowColor }}
      >
        {c.below}
      </span>
    </div>
  )
}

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
          {slides.map((s, i) => (
            <article
              key={s.title}
              className="grid w-full shrink-0 snap-start md:grid-cols-[38%_62%]"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.title}${s.circle ? ` — ${s.circle.label} ${s.circle.big}` : ''}`}
            >
              {/* Text panel */}
              <div
                className="relative order-2 flex flex-col justify-center px-6 pt-7 pb-16 md:order-1 md:min-h-[520px] md:px-12 md:py-14 lg:px-16"
                style={{ background: s.panel }}
              >
                {s.circle && (
                  <PriceCircle
                    c={s.circle}
                    className={`grid -top-[26px] right-5 z-10 w-[104px] ${s.circle.desktop === 'panel' ? 'md:top-auto md:right-9 md:bottom-9 md:w-[150px]' : 'md:hidden'}`}
                  />
                )}
                <p className="flex items-center gap-3 text-[13px] font-bold md:text-[15px]" style={{ color: s.eyebrowColor }}>
                  <span className="h-3 w-3 rotate-45 rounded-[2px]" style={{ background: s.diamond }} />
                  {s.eyebrow}
                </p>
                <h2
                  className={`mt-4 text-[28px] leading-[1.1] font-extrabold md:mt-6 md:pr-0 md:text-[42px] lg:text-[48px] ${s.circle ? 'pr-24' : ''}`}
                  style={{ color: s.titleColor }}
                >
                  {s.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed md:mt-5 md:text-lg" style={{ color: s.textColor }}>
                  {s.text}
                </p>
                {s.fine && (
                  <p className="mt-2 text-xs font-bold md:text-[13px]" style={{ color: s.fineColor }}>
                    {s.fine}
                  </p>
                )}
                <div className="mt-6 md:mt-8">
                  <button
                    onClick={() => go(s.to)}
                    className="rounded-full px-7 py-3.5 text-[15px] font-bold transition hover:brightness-95 md:px-8 md:py-4 md:text-base"
                    style={{ background: s.ctaBg, color: s.ctaColor }}
                  >
                    {s.cta}
                  </button>
                </div>
              </div>

              {/* Photo(s) */}
              <div className={`relative order-1 aspect-[4/3] overflow-hidden md:order-2 md:aspect-auto ${s.contain ? 'bg-white' : ''}`}>
                {s.photos.map((p, k) => (
                  <ImageWithFallback
                    key={p}
                    src={img(p)}
                    alt=""
                    className={`absolute top-0 h-full ${s.contain ? 'object-contain' : 'object-cover'}`}
                    style={{
                      left: `${(k * 100) / s.photos.length}%`,
                      width: `${100 / s.photos.length}%`,
                      objectPosition: s.photoPosition ?? 'center',
                    }}
                  />
                ))}
                {s.circle?.desktop === 'photo' && (
                  <PriceCircle c={{ ...s.circle, border: WHITE }} className="top-[3%] right-[3%] hidden w-[19%] max-w-[170px] md:grid" />
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Arrows (computer) + dots */}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 md:bottom-6 md:left-[69%]">
          <button onClick={() => show(active - 1)} aria-label="Previous offer" className="hidden h-10 w-10 items-center justify-center rounded-full bg-white/90 text-clix-purple shadow md:flex">
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 md:py-2.5">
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
