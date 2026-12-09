import { useState } from 'react'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { Logo } from './Logo'
import { useStore, type Route } from '../store'

const links: { label: string; route: Route }[] = [
  { label: 'Shop', route: { page: 'shop' } },
  { label: 'New collection', route: { page: 'shop', filter: 'new' } },
  { label: 'Our story', route: { page: 'home', anchor: 'our-story' } },
  { label: 'How to order', route: { page: 'shop', filter: 'all' } },
]

export function AnnouncementBar() {
  return (
    <div className="bg-clix-purple px-4 py-2 text-center text-[11px] font-semibold text-white md:text-[13px]">
      🎁 Limited offer: free delivery on orders over JD 40
      <span className="mx-2 opacity-50">·</span>
      <span className="opacity-90">Same-day delivery</span>
      <span className="mx-2 hidden opacity-50 md:inline">·</span>
      <span className="hidden opacity-90 md:inline">Cash on delivery or CliQ</span>
      <span className="mx-2 hidden opacity-50 md:inline">·</span>
      <span className="hidden opacity-90 md:inline">Made by a mom, loved by families</span>
    </div>
  )
}

export function Header() {
  const { go, bagCount, setBagOpen } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)

  const nav = (r: Route) => {
    setMenuOpen(false)
    go(r)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-clix-line bg-clix-base/95 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-5 md:h-[84px] md:px-12">
        {/* Left */}
        <div className="flex items-center gap-4">
          <button className="md:hidden" aria-label="Open menu" onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <button className="md:hidden" aria-label="Search">
            <Search size={22} />
          </button>
          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <button key={l.label} onClick={() => nav(l.route)} className="text-[15px] font-semibold hover:text-clix-purple">
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Logo */}
        <button onClick={() => nav({ page: 'home' })} aria-label="Clix-Tiles home">
          <Logo variant="secondary" />
        </button>

        {/* Right */}
        <div className="flex items-center justify-end gap-7">
          <button className="hidden md:block" aria-label="Search">
            <Search size={20} />
          </button>
          <button className="hidden text-[15px] font-semibold md:block">Account</button>
          <button onClick={() => setBagOpen(true)} className="relative flex items-center gap-2 text-[15px] font-semibold" aria-label={`Bag, ${bagCount} items`}>
            <ShoppingBag size={22} />
            <span className="hidden md:inline">Bag ({bagCount})</span>
            {bagCount > 0 && (
              <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-clix-purple px-1 text-[10px] font-bold text-white md:hidden">
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="border-t border-clix-line bg-clix-base px-5 pb-6 md:hidden">
          {links.map((l) => (
            <button key={l.label} onClick={() => nav(l.route)} className="block w-full border-b border-clix-line py-4 text-left text-lg font-bold">
              {l.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  )
}
