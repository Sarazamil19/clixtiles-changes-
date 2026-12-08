/**
 * Meta Pixel — tells Facebook/Instagram who visited and who ordered,
 * so ads can be measured and shown to the right people.
 * Pixel: "Sara Khalid's Pixel" in the Clix-Tiles ad account.
 */
import { META_PIXEL_ID } from './config'

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; loaded: boolean; version: string; push: unknown }

declare global {
  interface Window {
    fbq?: Fbq
    _fbq?: Fbq
  }
}

/** Loads Meta's pixel script once and records the first page view */
export function initPixel() {
  if (!META_PIXEL_ID || typeof window === 'undefined' || window.fbq) return
  try {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args)
      else fbq.queue.push(args)
    } as Fbq
    fbq.push = fbq
    fbq.loaded = true
    fbq.version = '2.0'
    fbq.queue = []
    window.fbq = fbq
    window._fbq = fbq
    const s = document.createElement('script')
    s.async = true
    s.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(s)
    fbq('init', META_PIXEL_ID)
    fbq('track', 'PageView')
  } catch {
    /* tracking must never break the shop */
  }
}

/** Sends a standard event, e.g. track('AddToCart', { value: 49, currency: 'JOD' }) */
export function track(event: string, params?: Record<string, unknown>) {
  try {
    window.fbq?.('track', event, params)
  } catch {
    /* ignore */
  }
}
