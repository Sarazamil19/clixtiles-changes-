import type { ImageKey } from './images'

export type ProductCategory = 'building' | 'mini' | 'plates'
export type ProductTag = 'ball-run' | 'car-track' | 'new'

export type Product = {
  id: string
  name: string
  price: number // JD — current (discounted) price
  /** Original price before the discount; shown crossed out */
  compareAt?: number
  category: ProductCategory
  tags: ProductTag[]
  badge?: string
  /** Short line under the name on cards */
  meta: string
  /** Main card image + whether it is a white-background packshot (shown uncropped) */
  image: ImageKey
  packshot: boolean
  gallery: ImageKey[]
  description: string
  facts: { value: string; label: string }[]
  inside: string
}

export const products: Product[] = [
  {
    id: 'gift-bundle-105-plates',
    name: 'Gift Bundle: 105 Infinity Set + Base Plates',
    price: 59,
    compareAt: 64,
    category: 'building',
    tags: ['new'],
    badge: 'Gift bundle',
    meta: '105 tiles + 2 base plates · 3+ yrs',
    image: 'bundlePackshot',
    packshot: true,
    gallery: [
      'bundlePackshot', 'bundleBannerMobile', 'box105', 'inside105', 'basePlatesBox',
      'basePlatesCastle', 'basePlatesBallRun', 'postVibrant', 'postClickIns',
    ],
    description:
      'The ready-made gift for little builders. Our bestselling 105 Infinity Set — with letters and numbers — plus two big 30 × 30 cm magnetic base plates (blue & green) for taller, steadier builds. Everything they need to build castles, cities and rockets from day one. Save JD 5 compared with buying them separately.',
    facts: [
      { value: '107', label: 'pieces' },
      { value: 'A–Z', label: '& 0–9' },
      { value: '3+', label: 'years' },
      { value: 'Save', label: 'JD 5' },
    ],
    inside:
      'The full 105 Infinity Set (32 squares, 10 tall triangles, 10 triangles, 10 right triangles, 10 square frames, 6 rectangles, 4 large squares, 4 window squares, 4 hexagons, 3 L-shapes and 12 letter & number Click-ins) plus 1 blue and 1 green magnetic base plate (each 30 × 30 cm), idea booklets and a sticker sheet.',
  },
  {
    id: 'infinity-105',
    name: '105 Infinity Set',
    price: 49,
    compareAt: 55,
    category: 'building',
    tags: [],
    badge: 'Bestseller',
    meta: '105 pieces · Letters & numbers · 3+ yrs',
    image: 'box105',
    packshot: true,
    gallery: [
      'box105', 'inside105', 'postVibrant', 'postOneSet', 'postClickIns',
      'postHexagon', 'postBrightColors', 'postStrongerMagnets', 'box105Booklet', 'box105Open',
    ],
    description:
      'Our signature set: 105 premium magnetic tiles including letters and numbers. Build castles, rockets and hot-air balloons — then spell your name. Designed for open-ended, screen-free play that grows problem-solving, engineering and fine-motor skills.',
    facts: [
      { value: '105', label: 'pieces' },
      { value: 'A–Z', label: '& 0–9' },
      { value: '3+', label: 'years' },
      { value: 'Free', label: 'idea booklet' },
    ],
    inside:
      '32 squares, 10 tall triangles, 10 triangles, 10 right triangles, 10 square frames, 6 rectangles, 4 large squares, 4 window squares, 4 hexagons, 3 L-shapes and 12 letter & number Click-ins — 105 pieces in total, plus a sticker sheet.',
  },
  {
    id: 'ball-run-90',
    name: '90 Pcs Ball Run',
    price: 39,
    compareAt: 47,
    category: 'building',
    tags: ['ball-run', 'new'],
    badge: 'New',
    meta: '90 pieces · Marbles & ramps · 3+ yrs',
    image: 'boxBallRun',
    packshot: true,
    gallery: ['boxBallRun', 'insideBallRun', 'ballRunTower', 'ballRunPlay', 'wallBallRun'],
    description:
      'Pastel magnetic tiles plus clear ramps, tubes and marbles. Build a tower, set the marbles rolling and redesign the run as many times as you like.',
    facts: [
      { value: '90', label: 'pieces' },
      { value: 'Marbles', label: 'included' },
      { value: '3+', label: 'years' },
      { value: 'Free', label: 'idea booklet' },
    ],
    inside:
      '6 marbles, 33 ball-run tiles, 8 short tubes, 8 long tubes, 12 corner pieces, 5 S-curves, 2 spiral funnels, 8 wavy tubes and 8 U-curves — 90 pieces in total.',
  },
  {
    id: 'car-track-65',
    name: '59 Pcs Car Track',
    price: 52,
    compareAt: 59,
    category: 'building',
    tags: ['car-track'],
    badge: 'Kids’ favourite',
    meta: '59 pieces · Roads & 2 cars · 3+ yrs',
    image: 'boxCarTrack',
    packshot: true,
    gallery: ['boxCarTrack', 'insideCarTrack', 'carTrackBoyBridge', 'carTrackShelf', 'carTrackGirl', 'carTrackPlay'],
    description:
      'Raised roads, ramps, bridges and two light-up cars that drive along the track. Build a city, a race loop or a multi-level highway.',
    facts: [
      { value: '59', label: 'pieces' },
      { value: '2', label: 'cars' },
      { value: '3+', label: 'years' },
      { value: 'Free', label: 'idea booklet' },
    ],
    inside:
      '22 road tiles (straights, curves, ramps, arrow, checker and parking tiles), 19 pillars (10 clear, 9 black), 10 road signs, 2 cars and a sticker sheet — 59 pieces in total.',
  },
  {
    id: 'mini-farm-50',
    name: '50 Pcs Mini Farm',
    price: 19,
    compareAt: 29,
    category: 'mini',
    tags: [],
    badge: 'Gift idea',
    meta: '50 pieces · Farm animals · Travel tin',
    image: 'miniFarm',
    packshot: true,
    gallery: ['miniFarm', 'miniFarmPlay', 'miniFarmBag', 'miniFarmInside', 'miniFarmIdeas'],
    description:
      'A 50-piece farm in a handy travel tin — barn, fences and animals for building on the go.',
    facts: [
      { value: '50', label: 'pieces' },
      { value: 'Tin', label: 'travel case' },
      { value: '3+', label: 'years' },
      { value: 'Farm', label: 'theme' },
    ],
    inside: 'Magnetic tiles, farm animal pieces and fences in a reusable tin — 50 pieces in total.',
  },
  {
    id: 'mini-fairy-50',
    name: '50 Pcs Mini Fairy Tale',
    price: 19,
    compareAt: 29,
    category: 'mini',
    tags: [],
    meta: '50 pieces · Castle & unicorn · Travel tin',
    image: 'miniFairyTale',
    packshot: false,
    gallery: ['miniFairyTale', 'miniFairyBag', 'miniFairyCar', 'miniFairyInside', 'miniFairyIdeas'],
    description:
      'A 50-piece fairy-tale castle in a pretty travel tin — towers, a princess and a unicorn to build stories with.',
    facts: [
      { value: '50', label: 'pieces' },
      { value: 'Tin', label: 'travel case' },
      { value: '3+', label: 'years' },
      { value: 'Fairy', label: 'theme' },
    ],
    inside: 'Pastel magnetic tiles, princess and unicorn figures in a reusable tin — 50 pieces in total.',
  },
  {
    id: 'base-plates-2',
    name: '2 Pcs Magnetic Base Plates',
    price: 15,
    compareAt: 25,
    category: 'plates',
    tags: ['new'],
    badge: 'New',
    meta: '2 plates · 30 × 30 cm · Blue & green · 3+ yrs',
    image: 'basePlatesBox',
    packshot: true,
    gallery: [
      'basePlatesBox', 'basePlatesInside', 'basePlatesCastle', 'basePlatesBallRun', 'basePlatesSize',
      'basePlatesBuilds', 'basePlatesQuality', 'platesBenefits', 'basePlates2pcs',
    ],
    description:
      'A big, steady base for every build. Two large magnetic plates — one blue, one green — each 30 × 30 cm. Tiles click on from any side, so towers stand taller and wobble less. Use them as the ground for a city, a farm or a racetrack, a roof for a castle, or the starting point for marble runs and ball mazes. More space invites bigger ideas and builds spatial thinking, patience and problem-solving. Made from BPA-free, food-grade ABS plastic with stronger magnets, riveted and ultrasonically welded for long-lasting play, with a star-diamond surface that resists scratches. Works with every Clix-Tiles set.',
    facts: [
      { value: '2', label: 'plates' },
      { value: '30 cm', label: 'square' },
      { value: '3+', label: 'years' },
      { value: 'Free', label: 'idea booklet' },
    ],
    inside: '1 blue and 1 green magnetic base plate (each 30 × 30 cm), plus an inspiration booklet.',
  },
  {
    id: 'crystal-base-plates-2',
    name: '2 Pcs Crystal Base Plates',
    price: 15,
    compareAt: 25,
    category: 'plates',
    tags: ['new'],
    badge: 'New',
    meta: '2 clear plates · 30 × 30 cm · 3+ yrs',
    image: 'crystalPlatesBox',
    packshot: true,
    gallery: [
      'crystalPlatesBox', 'crystalPlatesInside', 'crystalPlatesTower', 'crystalPlatesLeaves',
      'crystalPlatesSize', 'crystalPlatesDetails', 'platesBenefits',
    ],
    description:
      'Two big see-through magnetic plates, each 30 × 30 cm, for building higher and steadier. Tiles click on from any side, giving towers, castles and marble runs a strong base that doesn’t wobble. Because they’re crystal clear, light shines straight through — hold one up to a window, slip leaves, flowers or coloured paper underneath, or set it on a light table and watch every build glow. A floor, a roof, a bridge or a window: it’s up to them. Made from BPA-free, food-grade ABS plastic with stronger magnets, riveted and ultrasonically welded for long-lasting play, with a star-diamond surface that resists scratches. Works with every Clix-Tiles set.',
    facts: [
      { value: '2', label: 'clear plates' },
      { value: '30 cm', label: 'square' },
      { value: '3+', label: 'years' },
      { value: 'Free', label: 'idea booklet' },
    ],
    inside: '2 crystal-clear magnetic base plates (each 30 × 30 cm), plus an inspiration booklet.',
  },
]

export const getProduct = (id: string) => products.find((p) => p.id === id)
export const formatPrice = (n: number) => `JD ${n % 1 === 0 ? n : n.toFixed(2)}`
/** Delivery fee as shown to customers: "Free" when it is 0 */
export const formatDelivery = (n: number) => (Number(n) === 0 ? 'Free' : formatPrice(Number(n)))

/** Amount saved per item, or 0 if the product isn't discounted */
export const savingOf = (p: Product) => (p.compareAt && p.compareAt > p.price ? p.compareAt - p.price : 0)
