import { Link } from 'react-router-dom'
import { Diamond, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/50 pt-16 pb-8">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="text-primary">
                <Diamond size={24} strokeWidth={2} />
              </div>
              <span className="font-serif font-bold text-xl tracking-wide uppercase text-foreground">
                André Godoy
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              Odontologia de alta performance com foco em estética, reabilitação e implantes.
              Transformando sorrisos com arte, ciência e tecnologia em um ambiente premium e
              exclusivo.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-serif font-bold text-foreground text-lg mb-2">Tratamentos</h3>
            <nav className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Implantes Dentários
              </a>
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Lentes de Contato
              </a>
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Estética Dental
              </a>
              <a href="#especialidades" className="hover:text-primary transition-colors">
                Cirurgia Oral
              </a>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-serif font-bold text-foreground text-lg mb-2">Contato</h3>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>
                  Av. Pres. Juscelino Kubitschek, 1400
                  <br />
                  Vila Nova Conceição, São Paulo - SP
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+55 (11) 99999-9999</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>contato@drandregodoy.com.br</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Dr. André Godoy - CRO/SP 123456. Todos os direitos
            reservados.
          </p>
          <div className="flex gap-4">
            <Link to="#" className="hover:text-foreground transition-colors">
              Política de Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
