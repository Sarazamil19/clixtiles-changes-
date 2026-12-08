import { useState, type FormEvent } from 'react'
import { Facebook, Instagram, MessageCircle } from 'lucide-react'
import { Logo } from './Logo'
import { useStore, type Route } from '../store'
import { FACEBOOK_URL, INSTAGRAM_URL, whatsappLink } from '../data/config'

const columns: { title: string; links: { label: string; route?: Route }[] }[] = [
  {
    title: 'Shop',
    links: [
      { label: 'All sets', route: { page: 'shop', filter: 'all' } },
      { label: 'Building sets', route: { page: 'shop', filter: 'building' } },
      { label: 'Ball run', route: { page: 'shop', filter: 'ball-run' } },
      { label: 'Car track', route: { page: 'shop', filter: 'car-track' } },
      { label: 'Mini sets', route: { page: 'shop', filter: 'mini' } },
      { label: 'Base plates', route: { page: 'shop', filter: 'plates' } },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'Our story', route: { page: 'home', anchor: 'our-story' } },
      { label: 'Why Clix-Tiles', route: { page: 'home', anchor: 'safety' } },
      { label: 'Safety', route: { page: 'home', anchor: 'safety' } },
    ],
  },
  {
    title: 'Help',
    links: [{ label: 'How to order' }, { label: 'Delivery' }, { label: 'Returns' }, { label: 'Contact us' }],
  },
]

export function Footer() {
  const { go } = useStore()
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (email.includes('@')) setJoined(true)
  }

  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-8 md:px-12 md:pt-20 md:pb-9">
        <div className="flex flex-col gap-8 md:flex-row md:gap-12">
          <div className="md:flex-1">
            <h2 className="text-2xl font-bold md:text-[32px]">Join the Clix family</h2>
            <p className="mt-3 text-sm text-clix-muted md:text-base">10% off your first order, new sets first and free build ideas.</p>
            {joined ? (
              <p className="mt-5 text-sm font-semibold text-clix-purple">Thank you — you’re in! 🎉</p>
            ) : (
              <form onSubmit={submit} className="mt-5 flex h-[52px] w-full max-w-[420px] items-center rounded-full border border-clix-line bg-clix-base p-1.5 pl-5 md:h-14">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-clix-muted"
                />
                <button className="h-full rounded-full bg-clix-purple px-5 text-sm font-bold text-white hover:bg-clix-purple-dark">Sign up</button>
              </form>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3 md:flex md:gap-12">
            {columns.map((c) => (
              <div key={c.title} className="md:w-[180px]">
                <h3 className="text-[13px] font-bold md:text-sm">{c.title}</h3>
                <ul className="mt-3 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.route ? (
                        <button onClick={() => go(l.route!)} className="text-left text-[13px] text-clix-muted hover:text-clix-ink md:text-[15px]">
                          {l.label}
                        </button>
                      ) : (
                        <a href={whatsappLink(`Hi Clix-Tiles! I have a question about ${l.label.toLowerCase()}.`)} target="_blank" rel="noreferrer" className="text-[13px] text-clix-muted hover:text-clix-ink md:text-[15px]">
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-end justify-between gap-6 md:mt-16">
          <Logo variant="main" className="origin-bottom-left scale-75 md:scale-100" />
          <div className="flex flex-col items-end gap-3">
            <div className="flex gap-4">
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram size={22} />
              </a>
              <a href={FACEBOOK_URL} aria-label="Facebook">
                <Facebook size={22} />
              </a>
              <a href={whatsappLink('Hi Clix-Tiles!')} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <MessageCircle size={22} />
              </a>
            </div>
            <p className="hidden text-[13px] text-clix-muted md:block">© {new Date().getFullYear()} Clix-Tiles · Where learning meets play · Amman, Jordan · <button onClick={() => go({ page: 'admin' })} className="underline-offset-2 hover:underline">Admin</button></p>
          </div>
        </div>
        <p className="mt-6 text-xs text-clix-muted md:hidden">© {new Date().getFullYear()} Clix-Tiles · Where learning meets play · Amman, Jordan · <button onClick={() => go({ page: 'admin' })} className="underline-offset-2 hover:underline">Admin</button></p>
      </div>
    </footer>
  )
}
