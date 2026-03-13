import { Link } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { services, testimonials } from '@/lib/mock-data'

export default function Index() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full py-20 lg:py-32 overflow-hidden flex items-center justify-center min-h-[70vh]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        <div className="container px-4 flex flex-col items-center text-center animate-fade-in-up">
          <div className="inline-flex items-center rounded-full border px-3 py-1 mb-6 text-sm font-medium bg-muted/50 text-muted-foreground backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse" />
            Nova era digital
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl mb-6 text-balance">
            Transformando ideias em{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              experiências digitais
            </span>{' '}
            memoráveis.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
            Somos um estúdio de design e desenvolvimento focado em criar produtos digitais que não
            apenas parecem incríveis, mas entregam resultados reais.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button
              size="lg"
              className="h-14 px-8 text-base hover:scale-[1.02] transition-transform shadow-xl shadow-primary/20"
              asChild
            >
              <Link to="/contato">
                Começar Agora <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-base hover:scale-[1.02] transition-transform"
              asChild
            >
              <Link to="/portfolio">Ver Projetos</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y bg-muted/30 py-12">
        <div className="container px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x border-border/50">
            <div className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl font-bold text-foreground">100+</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Clientes Satisfeitos
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl font-bold text-foreground">5+</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Anos de Experiência
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl font-bold text-foreground">50+</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Projetos Entregues
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl font-bold text-foreground">15</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Prêmios de Design
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 container px-4">
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossas Especialidades</h2>
          <p className="text-muted-foreground text-lg">
            Soluções completas de ponta a ponta para elevar o seu negócio no mundo digital.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <Card
                key={service.id}
                className="group hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <Icon className="h-6 w-6 text-primary group-hover:text-white" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-muted/30 border-t">
        <div className="container px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">O que dizem sobre nós</h2>
            <p className="text-muted-foreground text-lg">
              Histórias de sucesso de quem já transformou seu negócio com a nossa ajuda.
            </p>
          </div>

          <div className="px-12 max-w-5xl mx-auto">
            <Carousel opts={{ align: 'start', loop: true }} className="w-full">
              <CarouselContent>
                {testimonials.map((testimonial) => (
                  <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/2">
                    <div className="p-2">
                      <Card className="border-border/50 bg-background/50 backdrop-blur">
                        <CardContent className="p-8">
                          <div className="flex gap-1 text-accent mb-6">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-5 w-5 fill-current" />
                            ))}
                          </div>
                          <p className="text-lg mb-8 italic">"{testimonial.content}"</p>
                          <div className="flex items-center gap-4">
                            <img
                              src={testimonial.avatar}
                              alt={testimonial.name}
                              className="h-12 w-12 rounded-full ring-2 ring-primary/20"
                            />
                            <div>
                              <p className="font-semibold text-foreground">{testimonial.name}</p>
                              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex" />
              <CarouselNext className="hidden md:flex" />
            </Carousel>
          </div>
        </div>
      </section>
    </div>
  )
}
