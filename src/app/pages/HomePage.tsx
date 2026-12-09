import { Hero } from '../components/sections/Hero'
import { PromoSlider } from '../components/sections/PromoSlider'
import { Bestsellers, BuiltToLast, Categories, Gallery, Intro, Reels, Safety, Story, WhatsNew } from '../components/sections/HomeSections'

export function HomePage() {
  return (
    <>
      <Hero />
      <PromoSlider />
      <Intro />
      <Categories />
      <Bestsellers />
      <BuiltToLast />
      <WhatsNew />
      <Reels />
      <Safety />
      <Story />
      <Gallery />
    </>
  )
}
