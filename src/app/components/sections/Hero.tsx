import { useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { img } from '../../data/images'
import { HERO_VIDEO_URL, INSTAGRAM_URL } from '../../data/config'
import { useStore } from '../../store'

/** Full-width hero. Plays HERO_VIDEO_URL (muted, looping) when set; otherwise shows the poster photo. */
export function Hero() {
  const { go } = useStore()
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(true)

  const togglePlay = () => {
    const v = video.current
    if (!v) return
    if (v.paused) {
      v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <section className="relative h-[640px] overflow-hidden md:h-[780px]">
      {HERO_VIDEO_URL ? (
        <video ref={video} className="absolute inset-0 h-full w-full object-cover" src={HERO_VIDEO_URL} poster={img('castlePlayroom')} autoPlay muted={muted} loop playsInline />
      ) : (
        <img src={img('castlePlayroom')} alt="A rainbow castle built from Clix-Tiles in a playroom" className="absolute inset-0 h-full w-full object-cover" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3d3631]/15 to-[#3d3631]/75" />

      <div className="relative mx-auto flex h-full max-w-[1440px] items-end px-5 pb-7 md:px-12 md:pb-16">
        <div className="w-full md:w-auto">
          <p className="text-[11px] font-bold tracking-[0.16em] text-white md:text-[13px]">WHERE LEARNING MEETS PLAY</p>
          <h1 className="mt-4 text-[44px] leading-[1.02] font-bold text-white md:mt-6 md:text-[84px] md:leading-none">
            Build it. Imagine it.
            <br />
            Grow with it.
          </h1>
          <div className="mt-6 flex flex-col items-stretch gap-4 md:mt-7 md:flex-row md:items-center md:gap-5">
            <button onClick={() => go({ page: 'shop' })} className="rounded-full bg-white px-7 py-4 font-bold text-clix-purple hover:bg-clix-base">
              Shop the collection
            </button>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 font-bold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white md:h-[52px] md:w-[52px]">
                <Play size={16} fill="white" />
              </span>
              Watch the film
            </a>
          </div>
        </div>

        {HERO_VIDEO_URL && (
          <div className="absolute top-4 right-4 flex gap-2 md:top-auto md:right-12 md:bottom-16">
            <button onClick={togglePlay} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3d3631]/45 text-white" aria-label={playing ? 'Pause video' : 'Play video'}>
              {playing ? <Pause size={14} fill="white" /> : <Play size={14} fill="white" />}
            </button>
            <button onClick={() => setMuted((m) => !m)} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3d3631]/45 text-white" aria-label={muted ? 'Unmute' : 'Mute'}>
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
