import { ShieldCheck, Award, Star, Clock } from 'lucide-react'

export const specialties = [
  {
    id: 1,
    title: 'Implantes Dentários',
    description:
      'Recupere sua função mastigatória e a estética do seu sorriso com implantes de alta precisão.',
    icon: ShieldCheck,
    colSpan: 'md:col-span-2 lg:col-span-2',
    image: 'https://img.usecurling.com/p/800/600?q=dental%20implant&color=black&dpr=2',
  },
  {
    id: 2,
    title: 'Lentes de Contato',
    description: 'Sorrisos transformados de forma minimamente invasiva com lentes ultrafinas.',
    icon: Award,
    colSpan: 'md:col-span-1 lg:col-span-1',
    image: 'https://img.usecurling.com/p/600/600?q=dental%20veneers&color=blue&dpr=2',
  },
  {
    id: 3,
    title: 'Estética Dental',
    description: 'Clareamento e harmonização do sorriso para resultados naturais e sofisticados.',
    icon: Star,
    colSpan: 'md:col-span-1 lg:col-span-1',
    image: 'https://img.usecurling.com/p/600/600?q=smile%20whitening&color=gray&dpr=2',
  },
  {
    id: 4,
    title: 'Cirurgia Oral',
    description:
      'Procedimentos complexos realizados com máxima segurança e conforto no nosso bloco cirúrgico premium.',
    icon: Clock,
    colSpan: 'md:col-span-2 lg:col-span-2',
    image: 'https://img.usecurling.com/p/800/600?q=surgery%20room&color=black&dpr=2',
  },
]

export const clinicalResults = [
  'https://img.usecurling.com/p/800/600?q=perfect%20smile&dpr=2',
  'https://img.usecurling.com/p/800/600?q=beautiful%20teeth&dpr=2',
  'https://img.usecurling.com/p/800/600?q=luxury%20clinic&dpr=2',
  'https://img.usecurling.com/p/800/600?q=happy%20smiling%20patient&dpr=2',
]

export const testimonials = [
  {
    id: 1,
    name: 'Carolina M.',
    role: 'Empresária',
    content:
      'O tratamento com lentes de contato mudou minha autoestima. A precisão e o cuidado do Dr. André são incomparáveis. Uma verdadeira experiência premium do início ao fim.',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=1',
  },
  {
    id: 2,
    name: 'Roberto V.',
    role: 'Advogado',
    content:
      'Tinha muito receio de fazer implantes, mas o Dr. André e sua equipe me passaram total segurança. A cirurgia foi indolor e a recuperação fantástica. Recomendo de olhos fechados.',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=male&seed=2',
  },
  {
    id: 3,
    name: 'Juliana P.',
    role: 'Arquiteta',
    content:
      'Clínica belíssima, atendimento atencioso e resultados que superaram todas as minhas expectativas. Meu sorriso está exatamente como eu sempre sonhei.',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=3',
  },
]

export const faqs = [
  {
    question: 'Como funciona a avaliação para Lentes de Contato?',
    answer:
      'Nossa avaliação inicia com um escaneamento intraoral 3D e fotografias profissionais. Em seguida, desenhamos seu novo sorriso digitalmente, permitindo que você visualize o resultado antes de iniciarmos qualquer intervenção clínica.',
  },
  {
    question: 'A colocação de implantes é dolorosa?',
    answer:
      'Não. Utilizamos anestésicos de alta eficácia e técnicas minimamente invasivas guiadas por computador. O conforto do paciente é nossa prioridade, garantindo uma experiência cirúrgica tranquila e uma recuperação rápida.',
  },
  {
    question: 'Qual a durabilidade dos tratamentos estéticos?',
    answer:
      'As lentes de contato em porcelana e os implantes possuem altíssima durabilidade, frequentemente acompanhando o paciente por décadas. O sucesso a longo prazo requer apenas a manutenção correta da higiene e visitas periódicas à clínica.',
  },
  {
    question: 'Vocês realizam tratamentos sob sedação?',
    answer:
      'Sim. Para pacientes mais ansiosos ou procedimentos complexos, oferecemos a opção de sedação consciente acompanhada por um médico anestesista especializado, garantindo total conforto e segurança.',
  },
]
