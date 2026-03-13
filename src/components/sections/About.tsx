import { CheckCircle2 } from 'lucide-react'

export function About() {
  return (
    <section id="sobre" className="py-24 bg-secondary/20 border-y border-border/50">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://img.usecurling.com/p/600/800?q=modern%20dental%20office&color=black&dpr=2"
              alt="Clínica"
              className="rounded-xl shadow-2xl object-cover aspect-[3/4] grayscale-[30%]"
            />
            <div className="absolute -bottom-8 -right-8 bg-card p-8 rounded-xl border border-border shadow-xl max-w-xs hidden md:block">
              <p className="font-serif text-2xl font-bold text-foreground mb-2">15+ Anos</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                De dedicação exclusiva à reabilitação oral e estética dental de alta performance.
              </p>
            </div>
          </div>
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">
                Sobre o Especialista
              </h2>
              <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6">
                Dr. André Godoy
              </h3>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Referência em Implantodontia e Odontologia Estética, o Dr. André Godoy construiu
                  sua trajetória fundamentada na excelência técnica e no atendimento humanizado.
                </p>
                <p>
                  Com formação pelas mais renomadas instituições, sua filosofia de trabalho alia o
                  rigor científico à sensibilidade artística, oferecendo tratamentos minimamente
                  invasivos que respeitam a biologia e valorizam a harmonia facial de cada paciente.
                </p>
              </div>
            </div>
            <ul className="space-y-4 pt-4 border-t border-border/50">
              {[
                'Especialista em Implantodontia',
                'Mestre em Prótese Dentária',
                'Membro da Sociedade Brasileira de Odontologia Estética',
                'Speaker e Professor de Pós-Graduação',
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-foreground font-medium">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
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
