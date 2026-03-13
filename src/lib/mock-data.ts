import { ShieldCheck, Sparkles, Stethoscope, Clock, CheckCircle } from 'lucide-react'

export const specialties = [
  {
    id: 1,
    title: 'Implantes Totais All-On-4',
    description:
      'Recupere seu sorriso e sua confiança com a técnica All-On-4. Dentes Fixos Sem Enxerto Ósseo e com Carga Imediata em poucos dias. A solução definitiva para quem busca qualidade de vida e excelência.',
    icon: ShieldCheck,
    className: 'md:col-span-2 md:row-span-2',
    image: 'https://img.usecurling.com/p/1200/800?q=dental%20implant%20surgery&color=blue&dpr=2',
  },
  {
    id: 2,
    title: 'Sem Enxerto Ósseo',
    description:
      'Técnicas avançadas que dispensam procedimentos longos e dolorosos de enxertia óssea prévia.',
    icon: Sparkles,
    className: 'md:col-span-1 md:row-span-1',
    image: 'https://img.usecurling.com/p/600/600?q=dental%20x-ray&color=gray&dpr=2',
  },
  {
    id: 3,
    title: 'Carga Imediata',
    description:
      'Saia com dentes fixos rapidamente. Previsibilidade e conforto do início ao fim do tratamento.',
    icon: Clock,
    className: 'md:col-span-1 md:row-span-1',
    image: 'https://img.usecurling.com/p/600/600?q=dentist%20tools&color=black&dpr=2',
  },
  {
    id: 4,
    title: 'Reabilitação Estética',
    description:
      'Harmonia facial e naturalidade. Cada sorriso é planejado digitalmente para resultados perfeitos.',
    icon: Stethoscope,
    className: 'md:col-span-2 md:row-span-1',
    image: 'https://img.usecurling.com/p/1200/600?q=beautiful%20smile&color=blue&dpr=2',
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Carolina M.',
    role: 'Empresária',
    content:
      'A experiência com a técnica All-On-4 foi libertadora. O Dr. André conduziu minha reabilitação com uma maestria incrível. Meu novo sorriso reflete exatamente quem eu sou.',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=12',
  },
  {
    id: 2,
    name: 'Roberto V.',
    role: 'Advogado',
    content:
      'Realizei os implantes sem enxerto e o processo foi surpreendentemente rápido. A infraestrutura tecnológica da clínica e a segurança transmitida pelo doutor fizeram toda a diferença.',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=male&seed=24',
  },
  {
    id: 3,
    name: 'Juliana P.',
    role: 'Arquiteta',
    content:
      'A carga imediata mudou minha vida em poucos dias. O resultado final ficou extremamente natural e devolveu minha confiança. Recomendo como a melhor opção em odontologia.',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=36',
  },
]
