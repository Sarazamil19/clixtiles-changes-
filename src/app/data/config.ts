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

// Every new order is emailed here (via EmailJS — settings below).
export const ORDER_EMAIL = 'clixtiles.orders@gmail.com' // e.g. 'orders@clixtiles.com'

export const ordersReady = () => Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)

/* ---------------- Emails (EmailJS — free, sends from your Gmail) ----------------
 * - New order  → you get an email at ORDER_EMAIL         (EMAILJS_OWNER_TEMPLATE_ID)
 * - Confirmed  → the customer gets an email              (EMAILJS_TEMPLATE_ID)
 * Paste the values from emailjs.com (steps in SETUP-ORDERS.md).
 */
export const EMAILJS_SERVICE_ID = 'service_6337m45' // e.g. 'service_ab12cd3'
export const EMAILJS_TEMPLATE_ID = 'template_prk3h7h' // customer "order confirmed" template, e.g. 'template_xy45z'
export const EMAILJS_OWNER_TEMPLATE_ID = 'template_dgb0zn8' // your "new order" template, e.g. 'template_ab12c'
export const EMAILJS_PUBLIC_KEY = 'QgQuCVe_rltVg1sd9' // Account → General → Public key

export const customerEmailsReady = () => Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY)
