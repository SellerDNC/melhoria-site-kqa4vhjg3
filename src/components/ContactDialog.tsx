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
      <DialogContent className="sm:max-w-[425px] border-border bg-card shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif font-bold text-foreground">
            Agendar Avaliação VIP
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-medium">
            Preencha seus dados. Nossa equipe especializada entrará em contato para agendar seu
            horário exclusivo.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-5 py-6">
          <div className="grid gap-2">
            <label
              htmlFor="name"
              className="text-sm font-bold uppercase tracking-wider text-muted-foreground"
            >
              Nome Completo
            </label>
            <Input
              id="name"
              placeholder="Ex: João da Silva"
              className="bg-background border-border text-foreground h-14 text-lg"
            />
          </div>
          <div className="grid gap-2">
            <label
              htmlFor="phone"
              className="text-sm font-bold uppercase tracking-wider text-muted-foreground"
            >
              WhatsApp
            </label>
            <Input
              id="phone"
              placeholder="(11) 99999-9999"
              className="bg-background border-border text-foreground h-14 text-lg"
            />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <Button className="w-full h-14 text-base font-bold uppercase tracking-wider shadow-lg">
            Solicitar Agendamento
          </Button>
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs font-bold uppercase tracking-widest">
              <span className="bg-card px-4 text-muted-foreground">Ou</span>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full h-14 text-base font-bold uppercase tracking-wider border-primary/50 hover:bg-primary hover:text-primary-foreground gap-3 transition-colors bg-background"
            asChild
          >
            <a href="https://wa.me/5511912512570" target="_blank" rel="noreferrer">
              <Phone className="h-5 w-5" /> WhatsApp (11) 91251-2570
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
