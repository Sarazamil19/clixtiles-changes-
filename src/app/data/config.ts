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

/* ---------------- Delivery ----------------
 * Fee by city (JD). Any city not listed uses DEFAULT_DELIVERY_FEE.
 */
export const DEFAULT_DELIVERY_FEE = 3
export const DELIVERY_FEES: Record<string, number> = {
  Amman: 3,
  Aqaba: 4,
}
/** Limited offer: free delivery when the items total reaches this (JD). Set to 0 to turn the offer off. */
export const FREE_DELIVERY_FROM = 40
export const freeDeliveryApplies = (subtotal: number) => FREE_DELIVERY_FROM > 0 && subtotal >= FREE_DELIVERY_FROM
export const deliveryFeeFor = (city: string, subtotal = 0) =>
  freeDeliveryApplies(subtotal) ? 0 : DELIVERY_FEES[city] ?? DEFAULT_DELIVERY_FEE

/* ---------------- Gift wrapping ----------------
 * Optional at checkout, charged once per order (JD). Set to 0 to hide the option.
 * Doesn't count towards the free-delivery total.
 */
export const GIFT_WRAP_PRICE = 2
export const GIFT_WRAP_ID = 'gift-wrap'

/* ---------------- CliQ ---------------- */
export const CLIQ_ALIAS = 'saraalzami'
export const CLIQ_NAME = 'Sara Alzamil' // the name customers see in their bank app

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

/* ---------------- Meta Pixel (Facebook / Instagram ads tracking) ---------------- */
export const META_PIXEL_ID = '846017883458980'
