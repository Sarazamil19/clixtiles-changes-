import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { getProduct, type Product } from './data/products'

/* ---------------- Navigation ---------------- */

export type Route =
  | { page: 'home'; anchor?: string }
  | { page: 'shop'; filter?: ShopFilter }
  | { page: 'product'; id: string }

export type ShopFilter = 'all' | 'building' | 'ball-run' | 'car-track' | 'mini' | 'new'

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

export function StoreProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>({ page: 'home' })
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

  const go = useCallback((r: Route) => {
    setRoute(r)
    setBagOpen(false)
    if (r.page === 'home' && r.anchor) {
      requestAnimationFrame(() => document.getElementById(r.anchor!)?.scrollIntoView({ behavior: 'smooth' }))
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [])

  const addToBag = useCallback((id: string, qty = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.id === id)
      if (found) return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l))
      return [...prev, { id, qty }]
    })
    setBagOpen(true)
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
