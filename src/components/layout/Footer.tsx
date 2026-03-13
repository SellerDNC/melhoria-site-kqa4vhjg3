import { Link } from 'react-router-dom'
import { Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer id="contato" className="bg-background border-t border-border/30 pt-24 pb-12 mt-auto">
      <div className="container px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          <div className="col-span-1 md:col-span-5 flex flex-col gap-8">
            <Link to="/" className="flex flex-col">
              <span className="font-serif font-medium text-3xl tracking-[0.15em] text-foreground uppercase leading-none">
                André Godoy
              </span>
              <span className="text-[10px] tracking-[0.4em] text-primary uppercase mt-3">
                Implantodontia Avançada
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md font-light">
              Especialista em Implantes Totais All-On-4. Recuperando sorrisos e confiança com
              tecnologia, precisão e carga imediata sem necessidade de enxerto ósseo.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a
                href="#"
                className="w-12 h-12 border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-500"
              >
                <Instagram size={20} strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="w-12 h-12 border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-500"
              >
                <Linkedin size={20} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          <div className="col-span-1 md:col-span-3 flex flex-col gap-8">
            <h3 className="font-sans font-medium text-foreground text-xs uppercase tracking-[0.2em] text-primary">
              Navegação
            </h3>
            <nav className="flex flex-col gap-4 text-sm text-muted-foreground font-light">
              <a href="#inicio" className="hover:text-primary transition-colors">
                Início
              </a>
              <a href="#sobre" className="hover:text-primary transition-colors">
                Sobre o Dr. André
              </a>
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Procedimentos
              </a>
              <a href="#curriculo" className="hover:text-primary transition-colors">
                Currículo
              </a>
            </nav>
          </div>

          <div className="col-span-1 md:col-span-4 flex flex-col gap-8">
            <h3 className="font-sans font-medium text-foreground text-xs uppercase tracking-[0.2em] text-primary">
              Contato & Local
            </h3>
            <div className="flex flex-col gap-6 text-sm text-muted-foreground font-light">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" strokeWidth={1.5} />
                <span className="leading-loose">
                  Av. Amador Bueno da Veiga 1230
                  <br />
                  Sala 1007, Penha
                  <br />
                  São Paulo - SP
                </span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="h-5 w-5 text-primary shrink-0" strokeWidth={1.5} />
                <span>+55 (11) 91251-2570</span>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-primary shrink-0" strokeWidth={1.5} />
                <span>contato@andregodoy.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-muted-foreground font-light tracking-wide uppercase">
          <p>
            © {new Date().getFullYear()} Dr. André Godoy - CRO/SP 123456. Todos os direitos
            reservados.
          </p>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-foreground transition-colors">
              Privacidade
            </Link>
            <Link to="#" className="hover:text-foreground transition-colors">
              Termos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
