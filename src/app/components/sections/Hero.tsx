import { img } from '../../data/images'
import { useStore } from '../../store'

/** Full-width hero photo. */
export function Hero() {
  const { go } = useStore()

  return (
    <section className="relative h-[640px] overflow-hidden md:h-[780px]">
      <img src={img('castlePlayroom')} alt="A rainbow castle built from Clix-Tiles in a playroom" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3d3631]/15 to-[#3d3631]/75" />

      <div className="relative mx-auto flex h-full max-w-[1440px] items-end px-5 pb-8 md:px-12 md:pb-16">
        <div className="w-full md:w-auto">
          <p className="text-[11px] font-bold tracking-[0.16em] text-white md:text-[13px]">WHERE LEARNING MEETS PLAY</p>
          <h1 className="mt-4 text-[44px] leading-[1.02] font-bold text-white md:mt-6 md:text-[84px] md:leading-none">
            Build it. Imagine it.
            <br />
            Grow with it.
          </h1>
          <button onClick={() => go({ page: 'shop' })} className="mt-6 w-full rounded-full bg-white px-7 py-4 font-bold text-clix-purple hover:bg-clix-base md:mt-7 md:w-auto">
            Shop the collection
          </button>
        </div>
      </div>
    </section>
  )
}
