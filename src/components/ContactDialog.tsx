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
      <DialogContent className="sm:max-w-[425px] border-border/50 bg-card">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif font-bold text-foreground">
            Agendar Consulta
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Preencha seus dados e nossa equipe de concierge entrará em contato rapidamente para
            confirmar seu horário.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <label htmlFor="name" className="text-sm font-medium text-foreground">
              Nome Completo
            </label>
            <Input
              id="name"
              placeholder="Seu nome"
              className="bg-background/50 border-border/50 text-foreground"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="phone" className="text-sm font-medium text-foreground">
              WhatsApp
            </label>
            <Input
              id="phone"
              placeholder="(11) 99999-9999"
              className="bg-background/50 border-border/50 text-foreground"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="interest" className="text-sm font-medium text-foreground">
              Procedimento de Interesse
            </label>
            <Input
              id="interest"
              placeholder="Ex: Lentes de Contato"
              className="bg-background/50 border-border/50 text-foreground"
            />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Button className="w-full h-12 text-base font-semibold">Solicitar Agendamento</Button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border/50" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Ou prefere agora?</span>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full h-12 text-base border-primary/30 hover:bg-primary/10 gap-2 text-foreground"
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
