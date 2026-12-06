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
} as const

export type ImageKey = keyof typeof files

export const img = (key: ImageKey) => `${IMAGE_BASE}/${files[key]}`
