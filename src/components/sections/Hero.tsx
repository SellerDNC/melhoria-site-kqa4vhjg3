import { Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import heroBg from '@/assets/1x1.4-1562c.png'

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-background"
    >
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background" />
        <div
          className="absolute inset-0 bg-[right_top] bg-cover bg-no-repeat opacity-60 mix-blend-luminosity"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        {/* Gradient overlays to ensure text legibility matching dark theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background/20 md:bg-gradient-to-r md:from-background md:via-background/70 md:to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="max-w-3xl">
          <div className="flex flex-col items-start space-y-8 animate-fade-in-up">
            <div className="flex items-center space-x-6 pt-10 md:pt-0">
              <span className="h-[1px] w-12 bg-primary block" />
              <span className="text-[11px] font-medium text-primary uppercase tracking-[0.3em]">
                Excelência em Implantes
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif font-light text-foreground leading-[1.1] tracking-tight drop-shadow-sm">
              Implantes Totais <br />
              <span className="text-primary italic font-serif mt-2 block pr-4">
                Sem Enxerto Ósseo.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed font-light">
              Recupere seu sorriso e sua confiança com a técnica All-On-4. Sorria novamente em
              poucos dias. Dentes Fixos Sem Enxerto Ósseo e com Carga Imediata.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto pt-4">
              <Button
                size="lg"
                className="w-full sm:w-auto text-[11px] uppercase tracking-[0.2em] font-medium rounded-none bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 h-14 px-10"
                asChild
              >
                <a
                  href="https://wa.me/5511912512570?text=Ol%C3%A1%20Dr.%20Andr%C3%A9%2C%20gostaria%20de%20agendar%20uma%20consulta%20sobre%20Implantes%20Totais."
                  target="_blank"
                  rel="noreferrer"
                >
                  Agendar Consulta
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-[11px] uppercase tracking-[0.2em] font-medium rounded-none bg-transparent text-foreground border-primary hover:bg-primary/10 transition-all duration-300 h-14 px-10 group"
                asChild
              >
                <a href="#sobre">
                  <Play className="mr-3 h-4 w-4 fill-primary text-primary group-hover:scale-110 transition-transform" />
                  Conhecer o Doutor
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4 animate-fade-in z-10 hidden md:flex">
        <span className="text-[9px] text-muted-foreground uppercase tracking-[0.3em] font-medium">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-muted-foreground/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-primary animate-slide-down" />
        </div>
      </div>
    </section>
  )
}
