import { ArrowRight, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ContactDialog } from '@/components/ContactDialog'
import heroBg from '@/assets/1x1.4-1562c.png'

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] md:min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-background"
    >
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-[center_top_10%] md:bg-[right_15%_top_15%] bg-no-repeat opacity-30 grayscale mix-blend-luminosity"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        {/* Gradient overlays to ensure text legibility matching dark theme */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20 md:bg-gradient-to-r md:from-background md:via-background/70 md:to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start space-y-10 animate-fade-in-up">
            <div className="inline-flex items-center space-x-3 bg-card/40 backdrop-blur-md px-5 py-2 border border-border/50 shadow-sm rounded-none">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-[10px] font-medium text-foreground uppercase tracking-[0.2em]">
                Agende sua avaliação hoje
              </span>
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-foreground leading-[1.1] tracking-tight drop-shadow-sm">
                Excelência em <span className="text-primary italic block mt-2">Implantes</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed font-light">
                Recupere sua autoestima e qualidade de vida com tratamentos odontológicos avançados
                e personalizados para você.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
              <ContactDialog>
                <Button
                  size="lg"
                  className="w-full sm:w-auto text-[11px] uppercase tracking-[0.2em] font-medium rounded-none bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 h-14 px-8 group"
                >
                  Agendar Consulta
                  <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </ContactDialog>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-[11px] uppercase tracking-[0.2em] font-medium rounded-none bg-transparent text-foreground hover:bg-transparent border-border hover:border-primary hover:text-primary transition-all duration-300 h-14 px-8"
                asChild
              >
                <a href="#especialidades">Conhecer Tratamentos</a>
              </Button>
            </div>

            <div className="flex items-center space-x-6 pt-8 border-t border-border/50 w-full max-w-md">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://img.usecurling.com/ppl/thumbnail?gender=${i % 2 === 0 ? 'male' : 'female'}&seed=${i + 15}`}
                    alt="Paciente"
                    className="w-12 h-12 rounded-full border-2 border-background shadow-sm grayscale opacity-80"
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
                  ))}
                </div>
                <span className="text-xs font-medium text-foreground/80 uppercase tracking-wider">
                  <strong className="text-primary font-bold">+500</strong> pacientes
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
