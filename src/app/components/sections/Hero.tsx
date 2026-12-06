import { img } from '../../data/images'
import { useStore } from '../../store'

/**
 * Hero: the girl-with-the-Click-box photo, always shown whole on white.
 * Mobile: photo on top, text and button below. Desktop: text left, photo right.
 */
export function Hero() {
  const { go } = useStore()

  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-10 md:px-12 md:py-10">
        <div className="order-1 md:order-2">
          <img
            src={img('heroGirlClick')}
            alt="A little girl building with Clix-Tiles next to the Clix box"
            className="aspect-[2576/1661] w-full object-contain"
          />
        </div>

        <div className="order-2 px-5 pt-4 pb-10 md:order-1 md:p-0">
          <p className="text-[11px] font-bold tracking-[0.16em] text-clix-purple md:text-[13px]">WHERE LEARNING MEETS PLAY</p>
          <h1 className="mt-3 text-[44px] leading-[1.02] font-bold text-clix-ink md:mt-5 md:text-[80px] md:leading-none">
            Imagine it.
            <br />
            <span className="text-clix-red">Click it.</span>
          </h1>
          <button
            onClick={() => go({ page: 'shop' })}
            className="mt-6 w-full rounded-full bg-clix-purple px-7 py-4 font-bold text-white hover:bg-clix-purple-dark md:mt-8 md:w-auto"
          >
            Shop the collection
          </button>
        </div>
      </div>
    </section>
  )
}
