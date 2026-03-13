import { ReactNode } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Phone } from 'lucide-react'

export default function ContactDialog({ trigger }: { trigger: ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-[450px] border-border/50 bg-card/95 backdrop-blur-xl shadow-2xl rounded-none p-8">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-2xl font-serif font-light text-foreground tracking-wide">
            Agendar <span className="text-primary italic">Avaliação</span>
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-light pt-2">
            Preencha seus dados. Nossa equipe especializada entrará em contato para agendar seu
            horário exclusivo.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 mb-8">
          <div className="grid gap-2">
            <label
              htmlFor="name"
              className="text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/80"
            >
              Nome Completo
            </label>
            <Input
              id="name"
              placeholder="Ex: João da Silva"
              className="bg-transparent border-border text-foreground h-12 rounded-none focus-visible:ring-primary focus-visible:border-primary placeholder:text-muted-foreground/50"
            />
          </div>
          <div className="grid gap-2">
            <label
              htmlFor="phone"
              className="text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/80"
            >
              WhatsApp
            </label>
            <Input
              id="phone"
              placeholder="(11) 99999-9999"
              className="bg-transparent border-border text-foreground h-12 rounded-none focus-visible:ring-primary focus-visible:border-primary placeholder:text-muted-foreground/50"
            />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Button className="w-full h-14 text-[11px] font-medium uppercase tracking-[0.2em] rounded-none bg-primary text-primary-foreground hover:bg-primary/90">
            Solicitar Agendamento
          </Button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border/50" />
            </div>
            <div className="relative flex justify-center text-[10px] font-medium uppercase tracking-[0.2em]">
              <span className="bg-card px-4 text-muted-foreground">Ou contate via</span>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full h-14 text-[11px] font-medium uppercase tracking-[0.2em] rounded-none border-border hover:border-primary hover:bg-transparent hover:text-primary gap-3 transition-colors bg-transparent text-foreground"
            asChild
          >
            <a href="https://wa.me/5511912512570" target="_blank" rel="noreferrer">
              <Phone className="h-4 w-4" /> (11) 91251-2570
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
