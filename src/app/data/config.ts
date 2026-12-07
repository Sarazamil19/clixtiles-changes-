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
export const SUPABASE_URL = 'https://kwyvhorcmupzhbdnjqsu.supabase.co'
export const SUPABASE_ANON_KEY = 'sb_publishable_HsrutNJ9j4guv2fb6cnI8g_t2mnkoFU' // publishable key (safe to be public)

// Every new order is emailed here (via formsubmit.co — free, no account).
// The first order sends you a one-time "activate" email; click it once.
export const ORDER_EMAIL = 'clixtiles.orders@gmail.com' // e.g. 'orders@clixtiles.com'

export const ordersReady = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)

/* ---------------- Customer emails (EmailJS — free, sends from your Gmail) ----------------
 * When you mark an order "Confirmed" in the dashboard, the customer gets an email.
 * Paste the 3 values from emailjs.com (steps in SETUP-ORDERS.md).
 */
export const EMAILJS_SERVICE_ID = '' // e.g. 'service_ab12cd3'
export const EMAILJS_TEMPLATE_ID = '' // e.g. 'template_xy45z'
export const EMAILJS_PUBLIC_KEY = '' // Account → General → Public key

export const customerEmailsReady = () => Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY)
