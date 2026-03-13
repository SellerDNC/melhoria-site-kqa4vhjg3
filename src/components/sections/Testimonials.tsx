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
      className="py-24 bg-secondary/20 border-y border-border/50 overflow-hidden"
    >
      <div className="container px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">
            Social Proof
          </h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-foreground">
            Experiências Reais
          </h3>
        </div>
        <div className="max-w-5xl mx-auto relative">
          <Carousel opts={{ align: 'center', loop: true }} className="w-full">
            <CarouselContent>
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/2 pl-4">
                  <Card className="border-border/50 bg-background/50 backdrop-blur-sm h-full">
                    <CardContent className="p-8 flex flex-col h-full justify-between">
                      <div>
                        <div className="flex gap-1 text-primary mb-6">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <p className="text-lg font-serif italic text-foreground mb-8 leading-relaxed">
                          "{testimonial.content}"
                        </p>
                      </div>
                      <div className="flex items-center gap-4 mt-auto">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="h-12 w-12 rounded-full border border-primary/20 object-cover"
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
            <CarouselPrevious className="hidden md:flex -left-12 bg-background border-border hover:bg-primary hover:text-primary-foreground" />
            <CarouselNext className="hidden md:flex -right-12 bg-background border-border hover:bg-primary hover:text-primary-foreground" />
          </Carousel>
        </div>
      </div>
    </section>
  )
}
