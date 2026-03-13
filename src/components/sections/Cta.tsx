import { MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ContactDialog from '@/components/ContactDialog'

export function Cta() {
  return (
    <section className="py-24 relative overflow-hidden border-b border-border/50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.15),transparent_70%)] -z-10" />
      <div className="container px-4 text-center max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-8 text-foreground leading-tight">
          Recupere seu sorriso e sua <span className="text-primary italic">confiança</span>
        </h2>
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed font-medium">
          Dentes Fixos Sem Enxerto Ósseo e com Carga Imediata. Dê o primeiro passo para a melhor
          versão do seu sorriso.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <ContactDialog
            trigger={
              <Button
                size="lg"
                className="h-16 px-10 text-lg uppercase tracking-wider font-bold shadow-xl shadow-primary/20 w-full sm:w-auto"
              >
                Agendar Avaliação
              </Button>
            }
          />
          <Button
            size="lg"
            variant="outline"
            className="h-16 px-10 text-lg uppercase tracking-wider font-bold border-primary hover:bg-primary hover:text-primary-foreground w-full sm:w-auto gap-3 transition-colors bg-card"
            asChild
          >
            <a href="https://wa.me/5511912512570" target="_blank" rel="noreferrer">
              <MessageSquare className="h-6 w-6" /> WhatsApp Direto
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
