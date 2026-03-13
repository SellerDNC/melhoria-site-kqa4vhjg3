import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, Diamond } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import ContactDialog from '@/components/ContactDialog'

const navLinks = [
  { name: 'Início', path: '#inicio' },
  { name: 'Sobre o Dr.', path: '#sobre' },
  { name: 'Especialidades', path: '#especialidades' },
  { name: 'Casos Clínicos', path: '#resultados' },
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
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        scrolled
          ? 'bg-background/80 backdrop-blur-md border-b border-border/50 py-4 shadow-sm'
          : 'bg-transparent py-6',
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div
          onClick={() => handleNavClick('#inicio')}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="text-primary group-hover:scale-105 transition-transform">
            <Diamond size={28} strokeWidth={2} />
          </div>
          <span className="font-serif font-bold text-xl tracking-wide text-foreground uppercase">
            André Godoy
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => handleNavClick(link.path)}
              className="text-sm font-medium transition-colors hover:text-primary text-muted-foreground"
            >
              {link.name}
            </button>
          ))}
          <ContactDialog
            trigger={<Button className="font-semibold shadow-md">Agendar Consulta</Button>}
          />
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex flex-col gap-8 pt-16 bg-background border-l-border/50"
            >
              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <button
                    key={link.path}
                    onClick={() => handleNavClick(link.path)}
                    className="text-2xl font-serif font-bold transition-colors hover:text-primary text-left text-muted-foreground"
                  >
                    {link.name}
                  </button>
                ))}
              </nav>
              <div className="mt-auto pb-8">
                <ContactDialog
                  trigger={
                    <Button className="w-full h-12 text-base font-semibold" size="lg">
                      Agendar Consulta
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
