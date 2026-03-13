import { Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { testimonials } from '@/lib/mock-data'

export function Testimonials() {
  return (
    <section
      id="resultados"
      className="py-32 bg-secondary/20 border-y border-border/30 overflow-hidden relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.03),transparent_70%)]" />

      <div className="container px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-[1px] w-8 bg-primary block"></span>
            <span className="text-[10px] font-medium text-primary uppercase tracking-[0.3em]">
              Resultados
            </span>
            <span className="h-[1px] w-8 bg-primary block"></span>
          </div>
          <h3 className="text-4xl md:text-5xl font-serif font-light text-foreground">
            Experiências Reais
          </h3>
        </div>

        <div className="max-w-5xl mx-auto relative">
          <Carousel opts={{ align: 'center', loop: true }} className="w-full">
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/2 pl-6">
                  <Card className="border-border/50 bg-background/50 backdrop-blur-sm h-full rounded-none">
                    <CardContent className="p-10 flex flex-col h-full justify-between">
                      <div>
                        <div className="flex gap-1 text-primary mb-8">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <p className="text-lg font-serif italic font-light text-foreground/90 mb-10 leading-relaxed">
                          "{testimonial.content}"
                        </p>
                      </div>
                      <div className="flex items-center gap-5 mt-auto pt-6 border-t border-border/50">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="h-12 w-12 rounded-full border border-primary/30 object-cover grayscale"
                        />
                        <div>
                          <p className="font-medium text-sm text-foreground uppercase tracking-wider">
                            {testimonial.name}
                          </p>
                          <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-16 bg-transparent border-border text-muted-foreground hover:text-primary hover:border-primary rounded-none h-12 w-12" />
            <CarouselNext className="hidden md:flex -right-16 bg-transparent border-border text-muted-foreground hover:text-primary hover:border-primary rounded-none h-12 w-12" />
          </Carousel>
        </div>
      </div>
    </section>
  )
}
