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
      <DialogContent className="sm:max-w-[425px] border-border bg-card">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif font-bold text-foreground">
            Agendar Avaliação
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Preencha seus dados. Nossa equipe de concierge entrará em contato para agendar seu
            horário exclusivo.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <label htmlFor="name" className="text-sm font-medium text-foreground">
              Nome Completo
            </label>
            <Input
              id="name"
              placeholder="Ex: João da Silva"
              className="bg-background border-border text-foreground h-12"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="phone" className="text-sm font-medium text-foreground">
              WhatsApp
            </label>
            <Input
              id="phone"
              placeholder="(11) 99999-9999"
              className="bg-background border-border text-foreground h-12"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="interest" className="text-sm font-medium text-foreground">
              Procedimento de Interesse
            </label>
            <Input
              id="interest"
              placeholder="Ex: Lentes de Contato, Implantes..."
              className="bg-background border-border text-foreground h-12"
            />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <Button className="w-full h-12 text-base font-semibold shadow-lg">
            Solicitar Agendamento
          </Button>
          <div className="relative my-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase tracking-wider">
              <span className="bg-card px-3 text-muted-foreground">Ou</span>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full h-12 text-base border-primary/50 hover:bg-primary hover:text-primary-foreground gap-2 transition-colors"
            asChild
          >
            <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer">
              <Phone className="h-4 w-4" /> Atendimento via WhatsApp
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
