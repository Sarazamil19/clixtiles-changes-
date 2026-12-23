/**
 * Remembers which ad a visitor came from, so each order shows it in the dashboard.
 * Reads the utm_ tags that the Meta ads add to the website link (both ?utm_… and #shop?utm_…).
 * Kept for 7 days on this phone/computer; a newer ad click replaces it.
 */
const KEY = 'clix-ad-source'
const KEEP_DAYS = 7

/** Friendly names for the tags used in the ads (anything else is shown as-is) */
const AD_NAMES: Record<string, string> = {
  gift_reel: 'Gift reel',
  winter_reel: 'Winter indoor reel',
  kids_hours_reel: 'Kids spend hours reel',
  gift_reel_video: 'Reminder · gift reel video',
  bundle_photo: 'Reminder · bundle photo',
}

function readParams(): URLSearchParams {
  const all = new URLSearchParams(window.location.search)
  const inHash = window.location.hash.split('?')[1]
  if (inHash) new URLSearchParams(inHash).forEach((v, k) => all.set(k, v))
  return all
}

function capture() {
  try {
    const p = readParams()
    const content = p.get('utm_content')
    const campaign = p.get('utm_campaign')
    const source = p.get('utm_source')
    let label = ''
    if (content) label = AD_NAMES[content] ?? content
    else if (campaign) label = campaign
    else if (p.get('fbclid')) label = 'Facebook/Instagram ad (no tag)'
    else if (source) label = source
    if (!label) return
    localStorage.setItem(KEY, JSON.stringify({ label, at: Date.now() }))
  } catch {
    /* storage unavailable — the order is still placed, just without the ad name */
  }
}

/** Name of the ad this visitor came from in the last 7 days, or '' */
export function adSource(): string {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return ''
    const { label, at } = JSON.parse(raw) as { label: string; at: number }
    if (Date.now() - at > KEEP_DAYS * 86_400_000) return ''
    return label
  } catch {
    return ''
  }
}

// Runs once when the website opens
if (typeof window !== 'undefined') capture()
