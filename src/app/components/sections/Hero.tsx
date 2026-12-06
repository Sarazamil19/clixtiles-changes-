import { img } from '../../data/images'
import { useStore } from '../../store'

/** Matches the photo's own background, so the photo and the text read as one picture */
const BG = '#f7f7f9'
const clear = 'rgba(247,247,249,0)'

/**
 * Hero: the girl with the Click box, blended into a matching background.
 * Mobile: headline on top, photo in the middle, button at the bottom.
 * Desktop: headline and button on the left wall of the photo, girl in the middle.
 */
export function Hero() {
  const { go } = useStore()

  return (
    <section className="relative h-[540px] overflow-hidden md:h-[720px]" style={{ backgroundColor: BG }}>
      {/* Photo — shown whole, edges faded into the background */}
      <div className="absolute bottom-[70px] left-[-5%] w-[118%] md:top-[3%] md:bottom-auto md:left-1/2 md:h-[94%] md:w-auto md:-translate-x-[54%]">
        <img
          src={img('heroGirlClick')}
          alt="A little girl building with Clix-Tiles next to the Clix box"
          className="block w-full md:h-full md:w-auto"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${BG} 0, ${clear} 10%, ${clear} 86%, ${BG} 100%), linear-gradient(${BG} 0, ${clear} 14%, ${clear} 86%, ${BG} 100%)`,
          }}
        />
      </div>

      {/* Desktop: soft wall behind the text */}
      <div
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{ background: `linear-gradient(90deg, ${BG} 0%, ${BG} 16%, ${clear} 26%, ${clear} 80%, ${BG} 88%)` }}
      />

      {/* Mobile: the button is pinned to the bottom of the hero. Desktop: it sits under the text. */}
      <div className="mx-auto max-w-[1440px] px-5 pt-9 md:relative md:z-10 md:px-12 md:pt-[90px]">
        <h1 className="relative z-10 text-[46px] leading-[1.02] font-bold tracking-tight text-clix-ink md:text-[84px] md:leading-none">
          Imagine it.
          <br />
          <span className="text-clix-orange">Click it.</span>
        </h1>
        <p className="relative z-10 mt-3.5 text-[11px] font-bold tracking-[0.16em] text-clix-purple md:mt-5 md:text-[13px]">
          WHERE KIDS CAN PLAY AND LEARN
        </p>
        <button
          onClick={() => go({ page: 'shop' })}
          className="absolute inset-x-5 bottom-[18px] z-10 rounded-full bg-clix-purple py-4 font-bold text-white shadow-[0_6px_18px_rgba(61,54,49,0.15)] hover:bg-clix-purple-dark md:static md:mt-8 md:px-8 md:py-[18px]"
        >
          Shop the collection
        </button>
      </div>
    </section>
  )
}
