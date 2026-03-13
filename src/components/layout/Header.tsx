import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, MapPin, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import ContactDialog from '@/components/ContactDialog'

const navLinks = [
  { name: 'Início', path: '#inicio' },
  { name: 'Sobre o Doutor', path: '#sobre' },
  { name: 'Procedimentos', path: '#especialidades' },
  { name: 'Depoimentos', path: '#resultados' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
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
    <header className="fixed top-0 w-full z-50 flex flex-col transition-all duration-500">
      <div
        className={cn(
          'bg-card text-muted-foreground transition-all duration-500 overflow-hidden',
          scrolled ? 'h-0 opacity-0' : 'h-auto opacity-100 py-2 border-b border-border/50',
        )}
      >
        <div className="container mx-auto px-4 flex flex-col lg:flex-row justify-between items-center gap-2 text-[11px] md:text-xs">
          <p className="text-primary font-medium text-center lg:text-left truncate w-full lg:w-auto">
            Recupere seu sorriso com a técnica All-On-4. Dentes Fixos Sem Enxerto Ósseo e com Carga
            Imediata.
          </p>
          <div className="flex items-center gap-4 shrink-0 hidden md:flex font-medium">
            <span className="flex items-center gap-1.5 hover:text-foreground transition-colors cursor-default">
              <MapPin className="h-3.5 w-3.5 text-primary" /> Av. Amador Bueno da Veiga 1230 sl 1007
              - SP
            </span>
            <span className="flex items-center gap-1.5 hover:text-foreground transition-colors cursor-default">
              <Phone className="h-3.5 w-3.5 text-primary" /> (11) 91251-2570
            </span>
          </div>
        </div>
      </div>

      <div
        className={cn(
          'transition-all duration-500',
          scrolled
            ? 'bg-background/95 backdrop-blur-xl border-b border-border/50 py-4 shadow-xl shadow-background/20'
            : 'bg-background/80 backdrop-blur-md py-6',
        )}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div
            onClick={() => handleNavClick('#inicio')}
            className="flex flex-col cursor-pointer group"
          >
            <span className="font-serif font-bold text-2xl tracking-widest text-foreground uppercase leading-none group-hover:text-primary transition-colors">
              André Godoy
            </span>
            <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mt-1">
              Implantodontia Avançada
            </span>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleNavClick(link.path)}
                className="text-xs font-semibold transition-colors hover:text-primary text-foreground uppercase tracking-widest"
              >
                {link.name}
              </button>
            ))}
            <ContactDialog
              trigger={
                <Button className="font-semibold shadow-lg shadow-primary/20 tracking-wide uppercase text-xs h-11 px-6">
                  Agendar Avaliação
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
                  className="text-foreground hover:bg-transparent"
                >
                  <Menu size={28} />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="flex flex-col gap-8 pt-16 bg-background border-l-border/50"
              >
                <SheetTitle className="sr-only">Menu de Navegação</SheetTitle>
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <button
                      key={link.path}
                      onClick={() => handleNavClick(link.path)}
                      className="text-2xl font-serif font-bold transition-colors hover:text-primary text-left text-foreground"
                    >
                      {link.name}
                    </button>
                  ))}
                </nav>
                <div className="mt-auto pb-8 flex flex-col gap-4">
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-primary" /> (11) 91251-2570
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" /> Av. Amador Bueno da Veiga 1230
                    </span>
                  </div>
                  <ContactDialog
                    trigger={
                      <Button className="w-full h-14 text-base font-semibold" size="lg">
                        Agendar Avaliação
                      </Button>
                    }
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
