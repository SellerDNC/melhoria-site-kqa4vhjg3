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
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>
      <Footer />

      {/* Floating WhatsApp CTA */}
      <a
        href="https://wa.me/5511912512570"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
        aria-label="Fale conosco no WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-full mr-4 bg-card text-foreground text-sm font-medium px-4 py-2 rounded-none opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-xl border border-border">
          Agendar Avaliação
        </span>
      </a>
    </div>
  )
}
