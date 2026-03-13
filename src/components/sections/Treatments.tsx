import { specialties } from '@/lib/mock-data'

export function Treatments() {
  return (
    <section id="especialidades" className="py-24 container px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">
          Tratamentos Premium
        </h2>
        <h3 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-foreground">
          Nossas Especialidades
        </h3>
        <p className="text-muted-foreground text-lg">
          Procedimentos odontológicos de alto padrão, personalizados para as necessidades únicas de
          cada sorriso.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[320px]">
        {specialties.map((service) => {
          const Icon = service.icon
          return (
            <div
              key={service.id}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:border-primary/50 ${service.colSpan}`}
            >
              <div className="absolute inset-0 opacity-40 group-hover:opacity-20 transition-opacity duration-500">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover mix-blend-luminosity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
              </div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                <div className="h-14 w-14 rounded-full bg-background/50 border border-border/50 backdrop-blur-md flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  <Icon className="h-6 w-6 text-foreground group-hover:text-primary-foreground transition-colors" />
                </div>
                <h4 className="text-2xl font-serif font-bold mb-3 text-foreground">
                  {service.title}
                </h4>
                <p className="text-muted-foreground transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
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
