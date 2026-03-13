import { Link } from 'react-router-dom'
import { Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 pt-20 pb-10">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="col-span-1 md:col-span-4 flex flex-col gap-6">
            <Link to="/" className="flex flex-col">
              <span className="font-serif font-bold text-2xl tracking-widest text-foreground uppercase leading-none">
                André Godoy
              </span>
              <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mt-1">
                Odontologia Estética
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Clínica odontológica de alto padrão especializada em implantes e reabilitação
              estética. Transformando sorrisos com excelência e tecnologia em São Paulo.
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
              Tratamentos
            </h3>
            <nav className="flex flex-col gap-4 text-sm text-muted-foreground">
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Implantes Dentários
              </a>
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Lentes de Contato
              </a>
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Reabilitação Oral
              </a>
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Odontologia Digital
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
                <span className="leading-relaxed">
                  Av. Pres. Juscelino Kubitschek, 1400
                  <br />
                  Vila Nova Conceição, São Paulo - SP
                  <br />
                  CEP 04543-000
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+55 (11) 99999-9999</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>contato@andregodoy.com.br</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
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
