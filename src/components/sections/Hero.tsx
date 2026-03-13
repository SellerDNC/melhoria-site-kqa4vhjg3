import { ArrowRight, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ContactDialog } from '@/components/ContactDialog'
import heroBg from '@/assets/1x1.4-1562c.png'

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[90vh] md:min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-slate-50"
    >
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-[center_top_10%] md:bg-[right_15%_top_15%] bg-no-repeat opacity-45 mix-blend-multiply"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        {/* Gradient overlays to ensure text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/85 to-slate-50/20 md:bg-gradient-to-r md:from-slate-50 md:via-slate-50/90 md:to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-200 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-slate-800">Agende sua avaliação hoje</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-slate-900 leading-tight tracking-tight drop-shadow-sm">
                Excelência em <span className="text-primary italic block mt-2">Implantes</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-800 max-w-lg leading-relaxed font-medium">
                Recupere sua autoestima e qualidade de vida com tratamentos odontológicos avançados
                e personalizados para você.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
              <ContactDialog>
                <Button
                  size="lg"
                  className="w-full sm:w-auto text-base group shadow-lg hover:shadow-xl transition-all duration-300 h-14 px-8"
                >
                  Agendar Consulta
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </ContactDialog>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-base bg-white/70 backdrop-blur-sm hover:bg-white border-slate-300 h-14 px-8"
                asChild
              >
                <a href="#treatments">Conhecer Tratamentos</a>
              </Button>
            </div>

            <div className="flex items-center space-x-4 pt-6 border-t border-slate-300/60 w-full max-w-md">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://img.usecurling.com/ppl/thumbnail?gender=${i % 2 === 0 ? 'male' : 'female'}&seed=${i + 15}`}
                    alt="Paciente"
                    className="w-12 h-12 rounded-full border-2 border-white shadow-sm"
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-sm font-medium text-slate-800 mt-1">
                  <strong>+500</strong> pacientes sorrindo
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
