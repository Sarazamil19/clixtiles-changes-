/**
 * Store settings — edit these in one place.
 */

// WhatsApp number in international format, digits only (no +, no spaces).
// ⚠️ Placeholder — replace with the real Clix-Tiles WhatsApp number.
export const WHATSAPP_NUMBER = '962700000000'

export const INSTAGRAM_URL = 'https://www.instagram.com/clixtiles/'
export const FACEBOOK_URL = '#'

// Images are served from the public GitHub repo so they also work inside Figma Make.
export const IMAGE_BASE =
  'https://raw.githubusercontent.com/Sarazamil19/clixtiles-changes-/main/public/images'

// Hero video: paste a direct .mp4 link here when your clip is ready.
// While empty, the hero shows its poster photo instead.
export const HERO_VIDEO_URL = ''

export const CURRENCY = 'JD'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
