import { specialties } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export function Treatments() {
  return (
    <section id="especialidades" className="py-24 container px-4">
      <div className="text-left md:text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">
          Excelência Clínica
        </h2>
        <h3 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-foreground leading-tight">
          Soluções Premium em <br className="hidden md:block" /> Reabilitação Oral
        </h3>
        <p className="text-muted-foreground text-lg md:text-xl font-medium">
          Procedimentos de alto padrão projetados para garantir segurança, rapidez e resultados
          definitivos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
        {specialties.map((service) => {
          const Icon = service.icon
          return (
            <div
              key={service.id}
              className={cn(
                'group relative overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:border-primary/50 shadow-lg',
                service.className,
              )}
            >
              <div className="absolute inset-0 opacity-40 group-hover:opacity-30 transition-opacity duration-500">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover grayscale-[30%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/80 to-background/20" />
              </div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                <div className="h-16 w-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-500 backdrop-blur-md">
                  <Icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h4 className="text-2xl md:text-3xl font-serif font-bold mb-4 text-foreground leading-tight">
                  {service.title}
                </h4>
                <p className="text-muted-foreground font-medium text-lg transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {service.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
