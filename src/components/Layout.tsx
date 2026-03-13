import { Outlet } from 'react-router-dom'
import { Header } from './layout/Header'
import { Footer } from './layout/Footer'
import ScrollToTop from './ScrollToTop'
import { MessageCircle } from 'lucide-react'

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-sans relative">
      <ScrollToTop />
      <Header />
      {/* Adjusted padding to account for the new top bar + main header height */}
      <main className="flex-grow pt-[120px] md:pt-[140px] flex flex-col">
        <Outlet />
      </main>
      <Footer />

      {/* Floating WhatsApp CTA */}
      <a
        href="https://wa.me/5511912512570"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
        aria-label="Fale conosco no WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-full mr-4 bg-card text-foreground text-sm font-semibold px-4 py-2 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-lg border border-border">
          Fale com a equipe!
        </span>
      </a>
    </div>
  )
}
