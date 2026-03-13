import { MessageSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ContactDialog from '@/components/ContactDialog'

export function Cta() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.1),transparent_70%)] -z-10" />
      <div className="container px-4 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground">
          Pronto para elevar seu sorriso?
        </h2>
        <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
          Agende uma consulta de avaliação com o Dr. André Godoy e descubra o padrão ouro em
          odontologia estética e reabilitação oral.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <ContactDialog
            trigger={
              <Button
                size="lg"
                className="h-14 px-8 text-base shadow-lg font-semibold w-full sm:w-auto"
              >
                Agendar Avaliação
              </Button>
            }
          />
          <Button
            size="lg"
            variant="outline"
            className="h-14 px-8 text-base border-primary/50 hover:bg-primary hover:text-primary-foreground w-full sm:w-auto gap-2 transition-colors"
            asChild
          >
            <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">
              <MessageSquare className="h-5 w-5" /> Falar no WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
