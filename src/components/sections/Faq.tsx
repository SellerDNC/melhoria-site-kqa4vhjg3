import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { faqs } from '@/lib/mock-data'

export function Faq() {
  return (
    <section id="faq" className="py-32 bg-background relative overflow-hidden">
      <div className="container px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-[1px] w-8 bg-primary block"></span>
            <span className="text-[10px] font-medium text-primary uppercase tracking-[0.3em]">
              Esclarecimentos
            </span>
            <span className="h-[1px] w-8 bg-primary block"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-foreground text-center mb-16">
            Dúvidas Frequentes
          </h2>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={`item-${faq.id}`}
                className="border border-border/50 bg-secondary/10 px-6 data-[state=open]:bg-secondary/30 transition-colors"
              >
                <AccordionTrigger className="text-left font-serif text-lg md:text-xl font-light hover:no-underline hover:text-primary py-6 data-[state=open]:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-light leading-relaxed pb-6 text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
