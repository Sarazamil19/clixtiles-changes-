import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getProduct, type Product } from './data/products'
import { initPixel, track } from './data/pixel'

/* ---------------- Navigation ---------------- */

export type Route =
  | { page: 'home'; anchor?: string }
  | { page: 'shop'; filter?: ShopFilter }
  | { page: 'product'; id: string }
  | { page: 'order'; id: string } // customer's confirmation page — link: #order/<id>
  | { page: 'admin' } // owner dashboard — link: #admin

export type ShopFilter = 'all' | 'building' | 'ball-run' | 'car-track' | 'mini' | 'plates' | 'new'

/* ---------------- Bag ---------------- */

export type BagLine = { product: Product; qty: number }

type Store = {
  route: Route
  go: (r: Route) => void
  bag: BagLine[]
  bagCount: number
  subtotal: number
  bagOpen: boolean
  setBagOpen: (v: boolean) => void
  addToBag: (id: string, qty?: number) => void
  /** Adds to the bag and goes straight to checkout */
  buyNow: (id: string, qty?: number) => void
  setQty: (id: string, qty: number) => void
  removeFromBag: (id: string) => void
  clearBag: () => void
  checkoutOpen: boolean
  setCheckoutOpen: (v: boolean) => void
}

const StoreContext = createContext<Store | null>(null)

const BAG_KEY = 'clix-bag'

function loadBag(): { id: string; qty: number }[] {
  try {
    const raw = localStorage.getItem(BAG_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

/** Pages that have their own link, so they can be bookmarked or shared */
function routeFromHash(): Route | null {
  const h = window.location.hash.replace(/^#\/?/, '').split('?')[0] // ignore ?utm_… tags after the page name
  if (h === 'admin') return { page: 'admin' }
  const m = h.match(/^order\/([0-9a-f-]{36})$/i)
  if (m) return { page: 'order', id: m[1] }
  // Shareable shop links (used by the ads): #shop, #shop/plates, #product/<id>
  const s = h.match(/^shop(?:\/([a-z-]+))?$/i)
  if (s) return SHOP_FILTERS.includes(s[1] as ShopFilter) ? { page: 'shop', filter: s[1] as ShopFilter } : { page: 'shop' }
  const p = h.match(/^product\/([a-z0-9-]+)$/i)
  if (p) return { page: 'product', id: p[1] }
  return null
}

const SHOP_FILTERS: ShopFilter[] = ['all', 'building', 'ball-run', 'car-track', 'mini', 'plates', 'new']

function hashFor(r: Route) {
  if (r.page === 'admin') return '#admin'
  if (r.page === 'order') return `#order/${r.id}`
  if (r.page === 'shop') return r.filter && r.filter !== 'all' ? `#shop/${r.filter}` : '#shop'
  if (r.page === 'product') return `#product/${r.id}`
  return ''
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => routeFromHash() ?? { page: 'home' })
  const [lines, setLines] = useState<{ id: string; qty: number }[]>(loadBag)
  const [bagOpen, setBagOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(lines))
    } catch {
      /* storage unavailable — bag still works for this visit */
    }
  }, [lines])

  // Meta Pixel: load once
  useEffect(() => {
    initPixel()
  }, [])

  // Typing #admin or opening an order link while the site is open
  useEffect(() => {
    const onHash = () => {
      const r = routeFromHash()
      if (r) setRoute(r)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = useCallback((r: Route) => {
    setRoute(r)
    if (r.page !== 'admin') track('PageView')
    setBagOpen(false)
    try {
      const url = window.location.pathname + window.location.search + hashFor(r)
      window.history.replaceState(null, '', url)
    } catch {
      /* some previews block history changes — navigation still works */
    }
    if (r.page === 'home' && r.anchor) {
      requestAnimationFrame(() => document.getElementById(r.anchor!)?.scrollIntoView({ behavior: 'smooth' }))
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [])

  const addToBag = useCallback((id: string, qty = 1) => {
    const p = getProduct(id)
    if (p) track('AddToCart', { content_ids: [id], content_name: p.name, content_type: 'product', value: p.price * qty, currency: 'JOD' })
    setLines((prev) => {
      const found = prev.find((l) => l.id === id)
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l))
      return [...prev, { id, qty }]
    })
    setBagOpen(true)
  }, [])

  const buyNow = useCallback((id: string, qty = 1) => {
    const p = getProduct(id)
    if (p) track('AddToCart', { content_ids: [id], content_name: p.name, content_type: 'product', value: p.price * qty, currency: 'JOD' })
    setLines((prev) => {
      const found = prev.find((l) => l.id === id)
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: Math.max(l.qty, qty) } : l))
      return [...prev, { id, qty }]
    })
    setBagOpen(false)
    setCheckoutOpen(true)
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) => (qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty } : l))))
  }, [])

  const removeFromBag = useCallback((id: string) => setLines((prev) => prev.filter((l) => l.id !== id)), [])
  const clearBag = useCallback(() => setLines([]), [])

  const bag = useMemo(
    () =>
      lines
        .map((l) => ({ product: getProduct(l.id), qty: l.qty }))
        .filter((l): l is BagLine => Boolean(l.product)),
    [lines],
  )
  const bagCount = bag.reduce((n, l) => n + l.qty, 0)
  const subtotal = bag.reduce((n, l) => n + l.qty * l.product.price, 0)

  // Lock page scroll while a drawer/modal is open
  useEffect(() => {
    document.body.style.overflow = bagOpen || checkoutOpen ? 'hidden' : ''
  }, [bagOpen, checkoutOpen])

  return (
    <StoreContext.Provider
      value={{
        route,
        go,
        bag,
        bagCount,
        subtotal,
        bagOpen,
        setBagOpen,
        addToBag,
        buyNow,
        setQty,
        removeFromBag,
        clearBag,
        checkoutOpen,
        setCheckoutOpen,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}
