import { Star, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ContactDialog from '@/components/ContactDialog'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative w-full min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.15),transparent_50%)]" />
      </div>
      <div className="container px-4 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-start animate-fade-in-up">
          <div className="inline-flex items-center rounded-full border border-primary/30 px-4 py-1.5 mb-6 text-sm font-medium bg-primary/10 text-primary-foreground backdrop-blur-sm uppercase tracking-wider">
            <Star className="h-3.5 w-3.5 mr-2 text-primary" fill="currentColor" />
            Excelência em Odontologia
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-6 text-balance leading-tight text-foreground">
            Sua autoridade em <br />
            <span className="text-primary italic">Sorrisos Perfeitos</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
            Dr. André Godoy une ciência, arte e tecnologia de ponta para transformar sorrisos e
            restaurar a confiança de pacientes exigentes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <ContactDialog
              trigger={
                <Button
                  size="lg"
                  className="h-14 px-8 text-base shadow-lg shadow-primary/20 w-full sm:w-auto"
                >
                  Agendar Consulta <Calendar className="ml-2 h-5 w-5" />
                </Button>
              }
            />
          </div>
        </div>
        <div className="relative animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <div className="aspect-[4/5] rounded-t-full overflow-hidden border border-border/50 shadow-2xl relative">
            <img
              src="https://img.usecurling.com/p/800/1000?q=male%20dentist%20portrait&color=blue&dpr=2"
              alt="Dr. André Godoy"
              className="w-full h-full object-cover grayscale-[20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
