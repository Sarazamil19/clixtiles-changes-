import { MessageCircle } from 'lucide-react'
import { useStore } from '../store'
import { getProduct } from '../data/products'
import { whatsappLink } from '../data/config'

/**
 * Small floating "Questions? Chat with us" button (bottom-right).
 * For questions only — ordering stays on the site.
 * Hidden on the order confirmation page and while the bag or checkout is open.
 */
export function WhatsAppButton() {
  const { route, bagOpen, checkoutOpen } = useStore()
  if (route.page === 'order' || route.page === 'admin' || bagOpen || checkoutOpen) return null

  const product = route.page === 'product' ? getProduct(route.id) : undefined
  const message = product
    ? `Hi Clix-Tiles! I have a question about the ${product.name} 😊`
    : 'Hi Clix-Tiles! I have a question 😊'

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noreferrer"
      aria-label="Questions? Chat with us on WhatsApp"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/15 transition hover:scale-105 md:right-6 md:bottom-6 md:px-5 md:py-3.5"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <MessageCircle size={24} strokeWidth={2.2} />
      <span className="hidden text-[15px] font-bold md:inline">Questions? Chat with us</span>
    </a>
  )
}
