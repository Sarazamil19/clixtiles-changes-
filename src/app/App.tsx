import { StoreProvider, useStore } from './store'
import { AnnouncementBar, Header } from './components/Header'
import { Footer } from './components/Footer'
import { BagDrawer } from './components/BagDrawer'
import { CheckoutModal } from './components/CheckoutModal'
import { WhatsAppButton } from './components/WhatsAppButton'
import { HomePage } from './pages/HomePage'
import { ShopPage } from './pages/ShopPage'
import { ProductPage } from './pages/ProductPage'
import { OrderPage } from './pages/OrderPage'
import { AdminPage } from './pages/AdminPage'

function Screens() {
  const { route } = useStore()

  // The owner dashboard has its own simple layout (no shop header or footer)
  if (route.page === 'admin') return <AdminPage />

  return (
    <div className="min-h-screen bg-clix-base font-sans text-clix-ink">
      <AnnouncementBar />
      <Header />
      <main>
        {route.page === 'home' && <HomePage />}
        {route.page === 'shop' && <ShopPage />}
        {route.page === 'product' && <ProductPage key={route.id} id={route.id} />}
        {route.page === 'order' && <OrderPage key={route.id} id={route.id} />}
      </main>
      <Footer />
      <BagDrawer />
      <CheckoutModal />
      <WhatsAppButton />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <Screens />
    </StoreProvider>
  )
}
