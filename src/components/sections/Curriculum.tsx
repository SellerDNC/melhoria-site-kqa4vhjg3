import { Check } from 'lucide-react'

export function Curriculum() {
  const highlights = [
    'Especialista em Implantes Totais All-On-4',
    '25 Anos de Experiência Clínica',
    '22 Anos de Docência e Ensino na Odontologia',
    'Pioneiro em Reabilitação sem Enxerto Ósseo',
    'Membro das principais academias de Implantodontia',
    'Milhares de sorrisos reconstruídos com sucesso',
  ]

  return (
    <section id="curriculo" className="py-32 bg-background relative border-t border-border/30">
      <div className="container px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <div className="sticky top-32">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-[10px] font-medium text-primary uppercase tracking-[0.3em]">
                  Trajetória Profissional
                </span>
                <span className="h-[1px] w-12 bg-primary/50 block"></span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground leading-[1.2] mb-8">
                Rigor Científico & <br className="hidden md:block" />
                <span className="italic text-primary">Prática de Excelência</span>
              </h2>
              <p className="text-muted-foreground font-light leading-relaxed mb-8">
                A união entre o ambiente acadêmico e a prática clínica diária garante a execução de
                tratamentos previsíveis, seguros e com estética impecável.
              </p>

              <div className="aspect-[4/5] relative w-full max-w-sm border-l border-b border-primary/30 p-4">
                <img
                  src="https://img.usecurling.com/p/600/800?q=dentist%20teaching%20dark&color=black&dpr=2"
                  alt="Dr. André ensinando"
                  className="w-full h-full object-cover grayscale opacity-80"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-12">
            <div className="space-y-16">
              {/* Timeline Item */}
              <div className="relative pl-8 md:pl-0">
                <div className="hidden md:block absolute left-[-41px] top-2 w-[1px] h-full bg-border"></div>
                <div className="hidden md:block absolute left-[-45px] top-2 w-2 h-2 rounded-full bg-primary ring-4 ring-background"></div>

                <h3 className="text-2xl font-serif text-foreground mb-4">Experiência e Docência</h3>
                <p className="text-muted-foreground font-light leading-relaxed mb-6">
                  Desde o início de sua carreira, o Dr. André Godoy compreendeu que o ensino é a
                  forma mais elevada de aprendizado. Por 22 anos, dedica-se a formar novos
                  especialistas, compartilhando sua expertise em casos de altíssima complexidade.
                </p>
                <div className="bg-card border border-border/50 p-8 relative overflow-hidden">
                  <div className="absolute right-0 top-0 opacity-5">
                    <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <ul className="space-y-4 relative z-10">
                    {highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-4 text-foreground/80 font-light text-sm"
                      >
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Approach Item */}
              <div className="relative pl-8 md:pl-0">
                <div className="hidden md:block absolute left-[-41px] top-2 w-[1px] h-full bg-border"></div>
                <div className="hidden md:block absolute left-[-45px] top-2 w-2 h-2 rounded-full bg-primary ring-4 ring-background"></div>

                <h3 className="text-2xl font-serif text-foreground mb-4">Filosofia de Trabalho</h3>
                <blockquote className="border-l-2 border-primary pl-6 py-2 my-6">
                  <p className="font-serif text-xl md:text-2xl text-foreground italic font-light leading-relaxed">
                    "A confiança não se compra, se conquista. Cada cirurgia é uma oportunidade de
                    devolver não apenas a função mastigatória, mas a dignidade do paciente."
                  </p>
                </blockquote>
                <p className="text-muted-foreground font-light leading-relaxed">
                  Utilizando infraestrutura de ponta e planejamento digital minucioso, oferece um
                  ambiente seguro onde a técnica All-On-4 é executada com precisão milimétrica.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
