export function About() {
  return (
    <section id="sobre" className="py-32 bg-background relative overflow-hidden">
      <div className="container px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative h-[500px] lg:h-[700px] w-full order-2 lg:order-1">
            <img
              src="https://img.usecurling.com/p/800/1000?q=dentist%20portrait%20dark&color=black&dpr=2"
              alt="Dr. André Godoy"
              className="absolute top-0 left-0 w-[75%] h-[80%] object-cover grayscale opacity-90 transition-all duration-700 hover:grayscale-0"
            />
            <img
              src="https://img.usecurling.com/p/600/800?q=dental%20surgery%20modern&color=black&dpr=2"
              alt="Clínica Moderna"
              className="absolute bottom-0 right-0 w-[60%] h-[65%] object-cover grayscale border-[12px] border-background z-10 shadow-2xl transition-all duration-700 hover:grayscale-0"
            />

            <div className="absolute top-1/2 -right-8 -translate-y-1/2 bg-card p-8 border border-border/50 shadow-2xl z-20 hidden md:block w-48">
              <p className="font-serif text-5xl font-light text-primary mb-2">26</p>
              <p className="text-muted-foreground text-[10px] uppercase tracking-[0.2em] font-medium leading-relaxed">
                Anos de Experiência
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start order-1 lg:order-2">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[10px] font-medium text-primary uppercase tracking-[0.3em]">
                O Especialista
              </span>
              <span className="h-[1px] w-12 bg-primary/50 block"></span>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground mb-10 leading-[1.2]">
              Décadas dedicadas ao estudo e ensino dos <br />
              <span className="italic text-primary">tratamentos reabilitadores</span>
            </h2>

            <div className="space-y-6 text-base text-muted-foreground leading-relaxed font-light max-w-lg">
              <p>
                O conhecimento acumulado em{' '}
                <strong className="text-foreground font-medium">
                  26 anos de experiência clínica
                </strong>
                , somados aos{' '}
                <strong className="text-foreground font-medium">
                  23 anos ensinando técnicas de Implantodontia avançada
                </strong>
                , nos permite em muitos casos, eliminar a necessidade de enxertos ósseos.
              </p>

              <div className="pt-2">
                <h3 className="text-xl md:text-2xl font-serif text-primary italic mb-4">
                  Confiança não se compra, se conquista.
                </h3>
                <p>
                  Nossa abordagem focada na técnica All-On-4, aliando profundo rigor científico,
                  experiência clínica e seguindo um protocolo de planejamento digital avançado, o
                  tratamento consiste na instalação de apenas 4 implantes por arcada, em posições
                  estratégicas, devolvendo seu Sorriso Fixo e Completo com carga imediata.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
