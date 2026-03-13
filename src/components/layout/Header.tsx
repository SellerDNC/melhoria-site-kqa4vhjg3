import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import ContactDialog from '@/components/ContactDialog'

const navLinks = [
  { name: 'Início', path: '#inicio' },
  { name: 'Sobre', path: '#sobre' },
  { name: 'Procedimentos', path: '#especialidades' },
  { name: 'Currículo', path: '#curriculo' },
  { name: 'Contato', path: '#contato' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (path: string) => {
    setIsOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.querySelector(path)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      document.querySelector(path)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-700 border-b',
        scrolled
          ? 'bg-background/95 backdrop-blur-md border-border/50 py-4 shadow-2xl'
          : 'bg-gradient-to-b from-background/90 to-transparent border-transparent py-6',
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <div
          onClick={() => handleNavClick('#inicio')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          {/* Using text logo to ensure high-end aesthetic, with image fallback structure */}
          <div className="flex flex-col">
            <span className="font-serif font-medium text-2xl tracking-[0.15em] text-foreground uppercase leading-none group-hover:text-primary transition-colors duration-500">
              André Godoy
            </span>
            <span className="text-[9px] tracking-[0.4em] text-primary uppercase mt-2 opacity-80">
              Implantodontia Avançada
            </span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => handleNavClick(link.path)}
              className="text-[11px] font-medium transition-colors hover:text-primary text-foreground/90 uppercase tracking-[0.2em]"
            >
              {link.name}
            </button>
          ))}
          <ContactDialog
            trigger={
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground tracking-[0.15em] uppercase text-[10px] h-10 px-8 rounded-none transition-all duration-500"
              >
                Agendar
              </Button>
            }
          />
        </nav>

        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-foreground hover:bg-transparent hover:text-primary transition-colors"
              >
                <Menu size={32} strokeWidth={1.5} />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex flex-col gap-8 pt-20 bg-background/95 backdrop-blur-xl border-l-border/50 w-full sm:w-[400px]"
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="flex flex-col gap-8">
                {navLinks.map((link) => (
                  <button
                    key={link.path}
                    onClick={() => handleNavClick(link.path)}
                    className="text-2xl font-serif font-light tracking-wide transition-colors hover:text-primary text-left text-foreground"
                  >
                    {link.name}
                  </button>
                ))}
              </nav>
              <div className="mt-auto pb-12 flex flex-col gap-6">
                <ContactDialog
                  trigger={
                    <Button className="w-full h-14 text-sm font-medium tracking-[0.2em] uppercase rounded-none bg-primary text-primary-foreground hover:bg-primary/90">
                      Agendar Avaliação
                    </Button>
                  }
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
