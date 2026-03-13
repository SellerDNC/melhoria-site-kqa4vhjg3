import { specialties } from '@/lib/mock-data'
import { ArrowUpRight } from 'lucide-react'

export function Treatments() {
  return (
    <section id="especialidades" className="py-32 bg-secondary/30 relative">
      <div className="container px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-[1px] w-12 bg-primary block"></span>
              <span className="text-[10px] font-medium text-primary uppercase tracking-[0.3em]">
                Procedimentos
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground leading-[1.2]">
              Soluções Premium em <br className="hidden md:block" /> Reabilitação Oral
            </h2>
          </div>
          <p className="text-muted-foreground text-base font-light max-w-sm leading-relaxed">
            Procedimentos de alto padrão projetados para garantir segurança, rapidez e resultados
            definitivos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialties.map((service, index) => {
            const isLarge = index === 0
            return (
              <div
                key={service.id}
                className={`group relative overflow-hidden bg-background border border-border/50 transition-all duration-700 hover:border-primary/50 ${
                  isLarge
                    ? 'md:col-span-2 lg:col-span-2 aspect-[16/9] lg:aspect-auto'
                    : 'aspect-square'
                }`}
              >
                <div className="absolute inset-0 z-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-60 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                </div>

                <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-10">
                  <div className="flex items-start justify-between mb-6">
                    <h3
                      className={`font-serif font-light text-foreground leading-tight ${
                        isLarge ? 'text-3xl md:text-4xl max-w-md' : 'text-2xl'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <div className="w-10 h-10 rounded-full bg-background/20 backdrop-blur border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-colors duration-500 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  <p className="text-muted-foreground font-light text-sm leading-relaxed max-w-md transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    {service.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
