import { Link } from 'react-router-dom'
import { Zap, Github, Twitter, Linkedin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t pt-16 pb-8">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                <Zap size={20} fill="currentColor" />
              </div>
              <span className="font-bold text-lg tracking-tight">Vanguard</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              Transformando ideias em experiências digitais memoráveis que impulsionam o seu
              negócio.
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-foreground">Navegação Rápida</h3>
            <nav className="flex flex-col gap-3 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary transition-colors">
                Início
              </Link>
              <Link to="/portfolio" className="hover:text-primary transition-colors">
                Portfólio de Projetos
              </Link>
              <Link to="/contato" className="hover:text-primary transition-colors">
                Entre em Contato
              </Link>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-foreground">Contato</h3>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <p>contato@vanguard.com.br</p>
              <p>+55 (11) 99999-9999</p>
              <p>Av. Paulista, 1000 - São Paulo, SP</p>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Vanguard Studio. Todos os direitos reservados.</p>
          <div className="flex gap-4">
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
