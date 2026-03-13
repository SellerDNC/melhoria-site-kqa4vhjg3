import { Outlet } from 'react-router-dom'
import { Header } from './layout/Header'
import { Footer } from './layout/Footer'
import ScrollToTop from './ScrollToTop'

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-sans">
      <ScrollToTop />
      <Header />
      <main className="flex-grow pt-[88px] md:pt-[104px] flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
