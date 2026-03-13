import { Calendar, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ContactDialog from '@/components/ContactDialog'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative w-full min-h-[85vh] flex items-center pt-16 pb-24 overflow-hidden border-b border-border/50"
    >
      <div className="absolute inset-0 z-0 bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.08),transparent_70%)]" />
        <div
          className="absolute inset-0 opacity-10 mix-blend-overlay"
          style={{
            backgroundImage:
              'url("https://img.usecurling.com/p/1920/1080?q=dark%20dental%20clinic&color=blue&dpr=2")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      </div>

      <div className="container px-4 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
        <div className="col-span-1 lg:col-span-7 flex flex-col items-start animate-fade-in-up">
          <div className="inline-flex items-center rounded-full border border-primary/30 px-4 py-1.5 mb-8 text-sm font-bold bg-primary/10 text-primary uppercase tracking-widest backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4 mr-2" />
            Autoridade em Implantodontia
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-[4.5rem] font-sans font-bold tracking-tight mb-8 text-balance leading-[1.1] text-foreground">
            Implantes Totais <br />
            <span className="text-primary">Sem Enxerto Ósseo!</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 leading-relaxed font-medium">
            Com 25 anos de experiência clínica e 22 anos ensinando, dedicamos décadas ao estudo dos
            desafios e soluções com implantes dentários AO4.
          </p>

          <div className="p-6 border-l-4 border-primary bg-card/50 backdrop-blur-sm rounded-r-xl mb-10 w-full max-w-2xl shadow-lg">
            <p className="text-xl md:text-2xl font-serif text-foreground italic leading-snug">
              "Confiança Não Se Compra Se Conquista!"
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <ContactDialog
              trigger={
                <Button
                  size="lg"
                  className="h-14 px-10 text-base font-bold uppercase tracking-wider shadow-lg shadow-primary/20 w-full sm:w-auto"
                >
                  Agendar Avaliação <Calendar className="ml-3 h-5 w-5" />
                </Button>
              }
            />
          </div>
        </div>

        <div
          className="col-span-1 lg:col-span-5 relative animate-fade-in-up hidden lg:block"
          style={{ animationDelay: '200ms' }}
        >
          <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-border shadow-2xl relative">
            <img
              src="https://img.usecurling.com/p/800/1066?q=senior%20male%20dentist%20portrait&color=blue&dpr=2"
              alt="Dr. André Godoy"
              className="w-full h-full object-cover grayscale-[40%] contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <p className="font-serif text-3xl font-bold text-foreground mb-1">Dr. André Godoy</p>
              <p className="text-primary font-semibold uppercase tracking-widest text-sm">
                Especialista em AO4
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
