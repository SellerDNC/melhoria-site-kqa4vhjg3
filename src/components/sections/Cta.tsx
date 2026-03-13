import { MessageSquare, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ContactDialog from '@/components/ContactDialog'

export function Cta() {
  return (
    <section className="py-32 relative overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <img
          src="https://img.usecurling.com/p/1920/600?q=dark%20dental%20office%20minimal&color=black&dpr=2"
          alt="Clínica"
          className="w-full h-full object-cover grayscale opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/50" />
      </div>

      <div className="container px-6 md:px-12 text-center max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light mb-8 text-foreground leading-[1.1]">
          Recupere seu sorriso e sua <span className="italic text-primary">confiança</span>
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground mb-16 leading-relaxed font-light max-w-2xl mx-auto">
          Dentes Fixos Sem Enxerto Ósseo e com Carga Imediata. Dê o primeiro passo para a melhor
          versão do seu sorriso em um ambiente seguro e sofisticado.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <ContactDialog
            trigger={
              <Button
                size="lg"
                className="h-16 px-12 text-[11px] uppercase tracking-[0.2em] font-medium rounded-none bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto gap-3 transition-all duration-500"
              >
                <Calendar className="h-4 w-4" /> Agendar Avaliação
              </Button>
            }
          />
          <Button
            size="lg"
            variant="outline"
            className="h-16 px-12 text-[11px] uppercase tracking-[0.2em] font-medium rounded-none border-border hover:border-primary hover:bg-transparent hover:text-primary w-full sm:w-auto gap-3 transition-all duration-500 bg-transparent text-foreground"
            asChild
          >
            <a href="https://wa.me/5511912512570" target="_blank" rel="noreferrer">
              <MessageSquare className="h-4 w-4" /> WhatsApp Direto
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
