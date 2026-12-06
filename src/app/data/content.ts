import type { ImageKey } from './images'

export const categories: {
  name: string
  note: string
  image: ImageKey
  dot: string
  filter: 'building' | 'ball-run' | 'car-track' | 'mini'
}[] = [
  { name: 'Building sets', note: '3 sets', image: 'rainbowArchBox', dot: 'bg-clix-purple', filter: 'building' },
  { name: 'Ball run', note: '90 pieces', image: 'ballRunTower', dot: 'bg-clix-green', filter: 'ball-run' },
  { name: 'Car track', note: '59 pieces', image: 'kidsCarTrack', dot: 'bg-clix-orange', filter: 'car-track' },
  { name: 'Mini sets', note: 'On-the-go tins', image: 'miniFairyBag', dot: 'bg-clix-red', filter: 'mini' },
]

export const whatsNew: { title: string; text: string; image: ImageKey; dot: string }[] = [
  { title: 'New Click-ins', text: 'Letters & numbers that click onto any tile', image: 'postClickIns', dot: 'bg-clix-green' },
  { title: 'New hexagon tiles', text: 'More shapes, more creative possibilities', image: 'postHexagon', dot: 'bg-clix-purple' },
  { title: 'Stronger magnets', text: 'Build bigger and sturdier', image: 'tilesFeatures', dot: 'bg-clix-red' },
  { title: 'Bright, vibrant colours', text: 'Tiles that spark curiosity', image: 'postBrightColors', dot: 'bg-clix-orange' },
]

export const reels: { title: string; url: string; image: ImageKey }[] = [
  { title: 'Magnetic wall', url: 'https://www.instagram.com/reel/DbqwqxQNTE-/', image: 'reelMagneticWall' },
  { title: 'Palestine flag', url: 'https://www.instagram.com/reel/DQMYwLQjXtk/', image: 'reelPalestineFlag' },
  { title: 'Car track', url: 'https://www.instagram.com/reel/DPzE5hfjWDa/', image: 'reelCarTrack' },
  { title: 'Ball maze', url: 'https://www.instagram.com/reel/CmUSj_CDAFi/', image: 'reelBallMaze' },
]

export const safetyPoints: { text: string; dot: string }[] = [
  { text: '100% non-toxic & BPA-free', dot: 'bg-clix-green' },
  { text: 'Made with food-grade plastic', dot: 'bg-clix-purple' },
  { text: 'Special finish for fewer scratches', dot: 'bg-clix-orange' },
  { text: 'Ultrasonic welding, secured with rivets', dot: 'bg-clix-red' },
  { text: 'Tested to ASTM F963-17, EN71 & AS/NZS ISO 8124', dot: 'bg-clix-purple' },
]

export const gallery: ImageKey[] = ['fairyCastle', 'pyramid', 'balloon', 'hexagons', 'unicornCastle', 'duckBoat']

export const jordanCities = [
  'Amman',
  'Zarqa',
  'Irbid',
  'Aqaba',
  'Salt',
  'Madaba',
  'Jerash',
  'Ajloun',
  'Mafraq',
  'Karak',
  'Tafilah',
  "Ma'an",
]
