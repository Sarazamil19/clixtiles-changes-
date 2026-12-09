import { IMAGE_BASE } from './config'

/**
 * Every photo used on the site, by name.
 * Files live in /public/images and are loaded from the GitHub repo (see IMAGE_BASE).
 */
const files = {
  // Product packshots (white background)
  box105: 'box-105.jpg',
  box105Booklet: 'box-105-booklet.jpg',
  box105Open: 'box-105-open.jpg',
  boxBallRun: 'box-ball-run.jpg',
  boxCarTrack: 'box-car-track.jpg',

  // Mini sets
  miniFarm: 'mini-farm.jpg',
  miniFarmPlay: 'mini-farm-play.jpg',
  miniFarmBag: 'mini-farm-bag.jpg',
  miniFarmInside: 'mini-farm-inside.jpg',
  miniFarmIdeas: 'mini-farm-ideas.jpg',
  miniFairyTale: 'mini-fairy-tale.jpg',
  miniFairyBag: 'mini-fairy-bag.jpg',
  miniFairyCar: 'mini-fairy-car.jpg',
  miniFairyInside: 'mini-fairy-inside.jpg',
  miniFairyIdeas: 'mini-fairy-ideas.jpg',

  // Lifestyle
  castlePlayroom: 'castle-playroom.jpg',
  archTableGirl: 'arch-table-girl.jpg',
  rainbowArchBox: 'rainbow-arch-box.jpg',
  ballRunTower: 'ball-run-tower.jpg',
  ballRunPlay: 'ball-run-play.jpg',
  wallBallRun: 'wall-ball-run.jpg',
  kidsCarTrack: 'kids-car-track.jpg',
  carTrackPlay: 'car-track-play.jpg',
  carTrackBox: 'car-track-box.jpg',
  boyCarTrack: 'boy-car-track.jpg',
  lettersHand: 'letters-hand.jpg',
  balloon: 'balloon.jpg',
  pyramid: 'pyramid.jpg',
  hexagons: 'hexagons.jpg',
  fairyCastle: 'fairy-castle.jpg',
  unicornCastle: 'unicorn-castle.jpg',
  duckBoat: 'duck-boat.jpg',
  castleAnimals: 'castle-animals.jpg',

  // Feature graphics
  inside105: 'inside-105.jpg',
  tilesFeatures: 'tiles-features.jpg',
  postClickIns: 'post-click-ins.jpg',
  postHexagon: 'post-hexagon.jpg',
  postBrightColors: 'post-bright-colors.jpg',
  postVibrant: 'post-vibrant.jpg',
  postOneSet: 'post-one-set.jpg',
  postStrongerMagnets: 'post-stronger-magnets.jpg',
  insideCarTrack: 'inside-car-track.jpg',
  insideBallRun: 'inside-ball-run.jpg',

  // Hero + more car track
  heroGirlClick: 'hero-girl-click.jpg',
  tileBigSquare: 'tile-big-square.png',
  carTrackBoyBridge: 'car-track-boy-bridge.jpg',
  carTrackShelf: 'car-track-shelf.jpg',
  carTrackGirl: 'car-track-girl.jpg',
  boyCarTrackWall: 'boy-car-track-wall.jpg',

  // Instagram reel covers
  reelBallMaze: 'reel-ball-maze.jpg',
  reelCarTrack: 'reel-car-track.jpg',
  reelPalestineFlag: 'reel-palestine-flag.jpg',
  reelMagneticWall: 'reel-magnetic-wall.jpg',

  // Base plates (blue & green) + crystal base plates
  basePlatesBox: 'base-plates-box.jpg',
  basePlatesInside: 'base-plates-inside.jpg',
  basePlatesCastle: 'base-plates-castle.jpg',
  basePlatesBallRun: 'base-plates-ball-run.jpg',
  basePlatesSize: 'base-plates-size.jpg',
  basePlatesBuilds: 'base-plates-builds.jpg',
  basePlatesQuality: 'base-plates-quality.jpg',
  basePlates2pcs: 'base-plates-2pcs.jpg',
  platesBenefits: 'plates-benefits.jpg',
  crystalPlatesBox: 'crystal-plates-box.jpg',
  crystalPlatesInside: 'crystal-plates-inside.jpg',
  crystalPlatesTower: 'crystal-plates-tower.jpg',
  crystalPlatesLeaves: 'crystal-plates-leaves.jpg',
  crystalPlatesSize: 'crystal-plates-size.jpg',
  crystalPlatesDetails: 'crystal-plates-details.jpg',

  // Gift bundle
  bundlePackshot: 'bundle-packshot.jpg',
  bundleBannerDesktop: 'bundle-banner-desktop.jpg',
  bundleBannerMobile: 'bundle-banner-mobile.jpg',
  bundlePedestal: 'bundle-pedestal.jpg',
  basePlatesCastleClean: 'base-plates-castle-clean.jpg',
} as const

export type ImageKey = keyof typeof files

export const img = (key: ImageKey) => `${IMAGE_BASE}/${files[key]}`

/**
 * Graphics with text or charts (inside charts, idea sheets, square posts).
 * These are always shown whole — never cropped — on a white background.
 */
const containKeys = new Set<ImageKey>([
  'box105', 'boxBallRun', 'boxCarTrack', 'miniFarm',
  'miniFarmInside', 'miniFarmIdeas', 'miniFairyInside', 'miniFairyIdeas',
  'inside105', 'insideCarTrack', 'insideBallRun', 'tilesFeatures',
  'postClickIns', 'postHexagon', 'postBrightColors', 'postVibrant', 'postOneSet', 'postStrongerMagnets',
  'basePlatesBox', 'basePlatesInside', 'basePlatesCastle', 'basePlatesBallRun', 'basePlatesSize',
  'basePlatesBuilds', 'basePlatesQuality', 'basePlates2pcs', 'platesBenefits',
  'crystalPlatesBox', 'crystalPlatesInside', 'crystalPlatesTower', 'crystalPlatesSize', 'crystalPlatesDetails',
  'bundlePackshot', 'bundleBannerMobile',
])

export const showWhole = (key: ImageKey) => containKeys.has(key)
