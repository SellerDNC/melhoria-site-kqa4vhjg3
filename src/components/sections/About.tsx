import { CheckCircle2 } from 'lucide-react'

export function About() {
  return (
    <section id="sobre" className="py-24 bg-secondary/30 border-b border-border/50 relative">
      <div className="container px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 md:order-1">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://img.usecurling.com/p/600/800?q=dental%20surgery%20room&color=black&dpr=2"
                alt="Clínica Moderna"
                className="rounded-2xl shadow-2xl object-cover aspect-[3/4] grayscale-[20%] border border-border/50"
              />
              <img
                src="https://img.usecurling.com/p/600/800?q=dentist%20teaching&color=blue&dpr=2"
                alt="Ensino Odontológico"
                className="rounded-2xl shadow-2xl object-cover aspect-[3/4] grayscale-[20%] border border-border/50 translate-y-8"
              />
            </div>
            <div className="absolute -bottom-4 -left-8 bg-primary p-8 rounded-2xl border border-primary/50 shadow-2xl max-w-[280px] hidden md:block z-20">
              <p className="font-serif text-4xl font-bold text-primary-foreground mb-2">25 Anos</p>
              <p className="text-primary-foreground/90 text-sm font-medium leading-relaxed">
                De experiência clínica transformando sorrisos com excelência e previsibilidade.
              </p>
            </div>
          </div>
          <div className="space-y-8 order-1 md:order-2">
            <div>
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-4">
                Trajetória Profissional
              </h2>
              <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-8 leading-tight">
                Dedicando décadas ao estudo dos implantes
              </h3>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed font-medium">
                <p>
                  Com <strong className="text-foreground">25 anos de experiência clínica</strong> e{' '}
                  <strong className="text-foreground">22 anos dedicados ao ensino</strong>, o Dr.
                  André Godoy tornou-se uma referência incontestável na Implantodontia moderna.
                </p>
                <p>
                  Sua abordagem focada na técnica All-On-4 e implantes sem enxerto ósseo permite
                  entregar resultados extraordinários, aliando profundo rigor científico a uma
                  execução clínica impecável. Confiança que se constrói em cada sorriso restaurado.
                </p>
              </div>
            </div>
            <ul className="space-y-5 pt-8 border-t border-border/50">
              {[
                'Especialista em Implantes Totais All-On-4',
                '25 Anos de Experiência Clínica',
                '22 Anos de Ensino na Odontologia',
                'Reabilitação de Alta Complexidade sem Enxerto',
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-foreground font-semibold">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
