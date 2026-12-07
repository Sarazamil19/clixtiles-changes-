/**
 * Store settings — edit these in one place.
 */

// WhatsApp number in international format, digits only (no +, no 00, no spaces).
export const WHATSAPP_NUMBER = '971553679676'

export const INSTAGRAM_URL = 'https://www.instagram.com/clixtiles/'
export const FACEBOOK_URL = '#'

// Images are served from the public GitHub repo so they also work inside Figma Make.
export const IMAGE_BASE =
  'https://raw.githubusercontent.com/Sarazamil19/clixtiles-changes-/main/public/images'

export const CURRENCY = 'JD'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/* ---------------- Orders (Supabase) ----------------
 * Paste the two values from Supabase → Project Settings → API.
 * The "anon public" key is safe to put here: the database rules in
 * supabase/setup.sql only let visitors ADD orders, never read them.
 */
export const SUPABASE_URL = '' // e.g. 'https://abcdefgh.supabase.co'
export const SUPABASE_ANON_KEY = '' // the long "anon public" key

// Every new order is emailed here (via formsubmit.co — free, no account).
// The first order sends you a one-time "activate" email; click it once.
export const ORDER_EMAIL = '' // e.g. 'orders@clixtiles.com'

export const ordersReady = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)
