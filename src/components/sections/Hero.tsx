import { Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ContactDialog from '@/components/ContactDialog'

export function Hero() {
  return (
    <section id="inicio" className="relative w-full h-screen flex items-center overflow-hidden">
      {/* Background with luxury overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40 z-10" />
        <div className="absolute inset-0 bg-background/40 z-10" />
        <img
          src="https://img.usecurling.com/p/1920/1080?q=dentist%20professional%20portrait&color=black&dpr=2"
          alt="Dr. André Godoy"
          className="w-full h-full object-cover object-center grayscale-[50%] opacity-70"
        />
      </div>

      <div className="container px-6 md:px-12 relative z-20 pt-20">
        <div className="max-w-3xl flex flex-col items-start animate-fade-in-up">
          <div className="flex items-center gap-4 mb-8">
            <span className="h-[1px] w-12 bg-primary block"></span>
            <span className="text-[10px] md:text-xs font-medium text-primary uppercase tracking-[0.3em]">
              Excelencia em Odontologia Estética
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-serif font-normal tracking-tight mb-8 text-balance leading-[1.05] text-foreground">
            Implantes Totais <br />
            <span className="italic font-light text-primary/90">Sem Enxerto Ósseo.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-12 leading-relaxed font-light">
            Recupere seu sorriso e sua confiança com a técnica All-On-4. Resultados definitivos,
            carga imediata e altíssima precisão técnica.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
            <ContactDialog
              trigger={
                <Button
                  size="lg"
                  className="h-14 px-10 text-[11px] font-medium uppercase tracking-[0.2em] rounded-none bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-500 w-full sm:w-auto"
                >
                  Agendar Avaliação
                </Button>
              }
            />
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-[11px] font-medium uppercase tracking-[0.2em] rounded-none border-border text-foreground hover:bg-white/5 hover:text-white transition-all duration-500 w-full sm:w-auto gap-3"
              asChild
            >
              <a href="#sobre">
                <Play className="h-4 w-4 text-primary" fill="currentColor" /> Conhecer o Doutor
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce opacity-50">
        <span className="text-[9px] uppercase tracking-[0.3em] text-foreground/70">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-foreground/50 to-transparent"></div>
      </div>
    </section>
  )
}
