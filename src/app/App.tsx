import { StoreProvider, useStore } from './store'
import { AnnouncementBar, Header } from './components/Header'
import { Footer } from './components/Footer'
import { BagDrawer } from './components/BagDrawer'
import { CheckoutModal } from './components/CheckoutModal'
import { HomePage } from './pages/HomePage'
import { ShopPage } from './pages/ShopPage'
import { ProductPage } from './pages/ProductPage'

function Screens() {
  const { route } = useStore()
  return (
    <div className="min-h-screen bg-clix-base font-sans text-clix-ink">
      <AnnouncementBar />
      <Header />
      <main>
        {route.page === 'home' && <HomePage />}
        {route.page === 'shop' && <ShopPage />}
        {route.page === 'product' && <ProductPage key={route.id} id={route.id} />}
      </main>
      <Footer />
      <BagDrawer />
      <CheckoutModal />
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
