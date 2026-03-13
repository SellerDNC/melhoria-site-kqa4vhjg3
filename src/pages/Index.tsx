import { Star, CheckCircle2, MessageSquare, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { specialties, clinicalResults, testimonials, faqs } from '@/lib/mock-data'
import ContactDialog from '@/components/ContactDialog'

export default function Index() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-background">
      {/* Hero Section */}
      <section
        id="inicio"
        className="relative w-full py-20 lg:py-32 overflow-hidden flex items-center justify-center min-h-[90vh]"
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />

        <div className="container px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start text-left animate-fade-in-up">
            <div className="inline-flex items-center rounded-full border border-primary/30 px-3 py-1 mb-6 text-sm font-medium bg-primary/10 text-primary-foreground backdrop-blur-sm">
              <Star className="h-4 w-4 mr-2 text-primary" fill="currentColor" />
              Excelência em Odontologia Estética
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight mb-6 text-balance leading-tight text-foreground">
              Sua autoridade em <br />
              <span className="text-primary font-serif">Sorrisos Perfeitos</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
              Dr. André Godoy une ciência, arte e tecnologia de ponta para transformar sorrisos e
              restaurar a confiança de pacientes exigentes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <ContactDialog
                trigger={
                  <Button
                    size="lg"
                    className="h-14 px-8 text-base shadow-xl shadow-primary/20 font-semibold w-full sm:w-auto"
                  >
                    Agendar Consulta <Calendar className="ml-2 h-5 w-5" />
                  </Button>
                }
              />
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-base border-primary/50 hover:bg-primary/10 w-full sm:w-auto"
                asChild
              >
                <a href="#especialidades">Conhecer Tratamentos</a>
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-6 pt-8 border-t border-border/50">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://img.usecurling.com/ppl/thumbnail?seed=${i}`}
                    alt="Paciente"
                    className="w-10 h-10 rounded-full border-2 border-background"
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  +500 pacientes transformados
                </span>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl transform rotate-3 scale-105 -z-10" />
            <img
              src="https://img.usecurling.com/p/800/1000?q=male%20doctor%20portrait&color=blue&dpr=2"
              alt="Dr. André Godoy"
              className="rounded-3xl object-cover w-full h-[600px] shadow-2xl border border-border/50"
            />
            {/* Trust Indicator Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-card/90 backdrop-blur-md p-6 rounded-2xl border border-border shadow-xl">
              <div className="flex items-center gap-4">
                <div className="bg-primary/20 p-3 rounded-full">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-xl text-foreground">15 Anos</p>
                  <p className="text-sm text-muted-foreground">de Experiência Clínica</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 bg-secondary/30">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <img
                src="https://img.usecurling.com/p/600/600?q=modern%20dental%20clinic&color=gray"
                alt="Clínica Dr. André Godoy"
                className="rounded-2xl shadow-lg object-cover aspect-square grayscale-[20%]"
              />
            </div>
            <div className="order-1 md:order-2 space-y-6">
              <h2 className="text-sm font-bold text-primary tracking-widest uppercase">
                Sobre o Especialista
              </h2>
              <h3 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
                Dr. André Godoy
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Referência em reabilitação oral e estética dental, Dr. André Godoy possui
                especialização e mestrado pelas principais instituições do país e exterior. Sua
                abordagem foca em tratamentos minimamente invasivos com resultados de alto impacto
                estético e funcional.
              </p>
              <ul className="space-y-4 mt-8">
                {[
                  'Especialista em Implantodontia',
                  'Mestre em Dentística Restauradora',
                  'Membro da Sociedade Brasileira de Odontologia Estética',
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

      {/* Specialties Bento Box */}
      <section id="especialidades" className="py-24 container px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">
            Tratamentos Premium
          </h2>
          <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-foreground">
            Nossas Especialidades
          </h3>
          <p className="text-muted-foreground text-lg">
            Procedimentos odontológicos de alto padrão, personalizados para as necessidades únicas
            de cada sorriso.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {specialties.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.id}
                className={`group relative overflow-hidden rounded-3xl border border-border/50 bg-card hover:border-primary/50 transition-all duration-500 ${service.colSpan}`}
              >
                <div className="absolute inset-0 opacity-40 group-hover:opacity-20 transition-opacity duration-500">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover grayscale-[30%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
                </div>

                <div className="absolute inset-0 p-8 flex flex-col justify-end z-10">
                  <div className="h-12 w-12 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold mb-2 text-foreground">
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

      {/* Social Proof & Results */}
      <section id="resultados" className="py-24 bg-secondary/30 border-y border-border/50">
        <div className="container px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">
              Casos de Sucesso
            </h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-foreground">
              Sorrisos Transformados
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            {clinicalResults.map((img, idx) => (
              <div
                key={idx}
                className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer"
              >
                <img
                  src={img}
                  alt={`Caso clínico ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-background text-foreground px-4 py-2 rounded-full text-sm font-medium">
                    Ver Antes/Depois
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif font-bold text-center mb-10 text-foreground">
              O que dizem nossos pacientes
            </h3>
            <Carousel opts={{ align: 'center', loop: true }} className="w-full">
              <CarouselContent>
                {testimonials.map((testimonial) => (
                  <CarouselItem key={testimonial.id} className="md:basis-full lg:basis-full">
                    <Card className="border-border/50 bg-background">
                      <CardContent className="p-8 md:p-12 text-center">
                        <div className="flex justify-center gap-1 text-primary mb-6">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 fill-current" />
                          ))}
                        </div>
                        <p className="text-xl md:text-2xl font-serif italic text-foreground mb-8">
                          "{testimonial.content}"
                        </p>
                        <div className="flex flex-col items-center gap-2">
                          <img
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            className="h-16 w-16 rounded-full border-2 border-primary/20"
                          />
                          <div>
                            <p className="font-semibold text-foreground">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-12" />
              <CarouselNext className="hidden md:flex -right-12" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Procedures Accordion / FAQ */}
      <section className="py-24 container px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-foreground">
            Dúvidas Frequentes
          </h2>
          <p className="text-muted-foreground">
            Informações detalhadas sobre nossos procedimentos e filosofia de trabalho.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border/50 py-2">
              <AccordionTrigger className="text-left text-lg font-medium text-foreground hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="container px-4 text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-foreground">
            Pronto para o sorriso dos seus sonhos?
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Dê o primeiro passo em direção à sua melhor versão. Agende uma avaliação exclusiva com o
            Dr. André Godoy.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <ContactDialog
              trigger={
                <Button
                  size="lg"
                  className="h-14 px-8 text-base shadow-xl font-semibold w-full sm:w-auto"
                >
                  Agendar Avaliação
                </Button>
              }
            />
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-base border-primary/50 hover:bg-primary/10 w-full sm:w-auto gap-2"
              asChild
            >
              <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">
                <MessageSquare className="h-5 w-5" /> Falar no WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
