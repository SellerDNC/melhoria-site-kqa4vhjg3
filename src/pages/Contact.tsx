import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { Mail, MapPin, Phone, Send, Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'

const formSchema = z.object({
  name: z.string().min(2, { message: 'O nome deve ter pelo menos 2 caracteres.' }),
  email: z.string().email({ message: 'Insira um e-mail válido.' }),
  subject: z.string().min(5, { message: 'O assunto deve ter pelo menos 5 caracteres.' }),
  message: z.string().min(10, { message: 'A mensagem deve ter pelo menos 10 caracteres.' }),
})

export default function Contact() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: 'Mensagem enviada com sucesso!',
        description: 'Retornaremos o seu contato o mais breve possível.',
      })
      form.reset()
    }, 1500)
  }

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-6xl animate-fade-in-up">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Vamos conversar?</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Pronto para transformar sua ideia em realidade? Preencha o formulário abaixo e nossa
          equipe entrará em contato.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Contact Info */}
        <div className="flex flex-col gap-10 bg-muted/30 p-8 md:p-12 rounded-3xl border">
          <div>
            <h3 className="text-2xl font-bold mb-8">Informações de Contato</h3>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 group">
                <div className="bg-background border p-4 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors shadow-sm">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">E-mail</p>
                  <p className="font-semibold text-lg">contato@vanguard.com.br</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="bg-background border p-4 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors shadow-sm">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">Telefone</p>
                  <p className="font-semibold text-lg">+55 (11) 99999-9999</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="bg-background border p-4 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors shadow-sm">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-medium mb-1">Localização</p>
                  <p className="font-semibold text-lg">
                    Av. Paulista, 1000
                    <br />
                    São Paulo, SP
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-8 border-t">
            <div className="w-full h-48 bg-muted rounded-xl border overflow-hidden relative group">
              {/* Map placeholder */}
              <div className="absolute inset-0 bg-[url('https://img.usecurling.com/p/800/400?q=map&color=gray')] bg-cover bg-center opacity-50 group-hover:opacity-80 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center bg-background/20 backdrop-blur-[2px]">
                <Button variant="secondary" className="shadow-lg">
                  Abrir no Mapa
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-card border shadow-xl shadow-primary/5 rounded-3xl p-8 md:p-12">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">Nome Completo</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Seu nome"
                        className="h-12 bg-muted/50 text-base"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">E-mail Profissional</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="seu@email.com"
                        type="email"
                        className="h-12 bg-muted/50 text-base"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">Assunto</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Qual o motivo do contato?"
                        className="h-12 bg-muted/50 text-base"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base">Mensagem</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Conte-nos um pouco sobre o seu projeto..."
                        className="min-h-[150px] resize-y bg-muted/50 text-base p-4"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                size="lg"
                className="w-full h-14 text-base mt-4"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Enviando...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" /> Enviar Mensagem
                  </>
                )}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  )
}
