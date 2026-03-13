import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ContactDialog } from '@/components/ContactDialog'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Dr. André Godoy', href: '#sobre' },
    { name: 'Tratamentos', href: '#especialidades' },
    { name: 'Contato', href: '#contato' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-sm py-4 border-b border-border/50'
          : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex flex-col z-50">
            <span className="text-xl md:text-2xl font-serif font-light text-foreground tracking-widest leading-none uppercase">
              André Godoy
            </span>
            <span className="text-[8px] md:text-[9px] font-medium text-primary mt-2 uppercase tracking-[0.3em]">
              Odontologia Avançada
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-10">
            <ul className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[10px] font-medium text-foreground/80 hover:text-primary transition-colors uppercase tracking-[0.15em]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <ContactDialog>
              <Button
                variant="outline"
                className="rounded-none border-primary text-primary hover:bg-primary hover:text-primary-foreground text-[10px] uppercase tracking-[0.2em] font-medium h-12 px-8 bg-transparent transition-all"
              >
                Agendar
              </Button>
            </ContactDialog>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden z-50 p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`fixed inset-0 bg-background z-40 transition-transform duration-500 ease-in-out lg:hidden flex flex-col justify-center items-center ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex flex-col items-center space-y-8 w-full px-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-2xl font-serif font-light text-foreground hover:text-primary transition-colors uppercase tracking-widest"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="w-full pt-10 mt-4 border-t border-border/50 flex justify-center">
            <ContactDialog>
              <Button
                size="lg"
                className="w-full max-w-sm h-14 rounded-none text-xs uppercase tracking-[0.2em] bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Agendar Consulta
              </Button>
            </ContactDialog>
          </div>
        </nav>
      </div>
    </header>
  )
}
