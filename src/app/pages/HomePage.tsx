import { Hero } from '../components/sections/Hero'
import { Bestsellers, BuiltToLast, Categories, Gallery, Intro, Reels, Safety, Story, WhatsNew } from '../components/sections/HomeSections'

export function HomePage() {
  return (
    <>
      <Hero />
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
