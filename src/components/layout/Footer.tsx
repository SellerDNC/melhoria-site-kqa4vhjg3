import { Link } from 'react-router-dom'
import { Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 pt-20 pb-10 mt-auto">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="col-span-1 md:col-span-4 flex flex-col gap-6">
            <Link to="/" className="flex flex-col">
              <span className="font-serif font-bold text-2xl tracking-widest text-foreground uppercase leading-none">
                André Godoy
              </span>
              <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mt-1">
                Implantodontia Avançada
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Especialistas em Implantes Totais All-On-4. Recuperando sorrisos e confiança com
              tecnologia, precisão e carga imediata sem necessidade de enxerto ósseo.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="col-span-1 md:col-span-3 md:col-start-6 flex flex-col gap-6">
            <h3 className="font-serif font-bold text-foreground text-lg uppercase tracking-wider">
              Procedimentos
            </h3>
            <nav className="flex flex-col gap-4 text-sm text-muted-foreground font-medium">
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Implantes Totais All-On-4
              </a>
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Dentes Sem Enxerto Ósseo
              </a>
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Carga Imediata
              </a>
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Reabilitação Estética
              </a>
            </nav>
          </div>

          <div className="col-span-1 md:col-span-4 flex flex-col gap-6">
            <h3 className="font-serif font-bold text-foreground text-lg uppercase tracking-wider">
              Contato & Local
            </h3>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span className="leading-relaxed font-medium">
                  Av. Amador Bueno da Veiga 1230
                  <br />
                  Sala 1007, Penha
                  <br />
                  São Paulo - SP
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span className="font-medium">+55 (11) 91251-2570</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="font-medium">contato@andregodoy.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-medium">
          <p>
            © {new Date().getFullYear()} Dr. André Godoy - CRO/SP 123456. Todos os direitos
            reservados.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-foreground transition-colors">
              Política de Privacidade
            </Link>
            <Link to="#" className="hover:text-foreground transition-colors">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
