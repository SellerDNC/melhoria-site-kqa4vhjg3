import { ShieldCheck, Sparkles, Stethoscope, Microscope } from 'lucide-react'

export const specialties = [
  {
    id: 1,
    title: 'Implantes Dentários',
    description:
      'Reabilitação oral completa com implantes de titânio e zircônia, devolvendo função mastigatória e estética natural com precisão cirúrgica.',
    icon: ShieldCheck,
    colSpan: 'md:col-span-2 lg:col-span-2',
    image: 'https://img.usecurling.com/p/800/600?q=dental%20implant%20surgery&color=black&dpr=2',
  },
  {
    id: 2,
    title: 'Lentes de Contato',
    description:
      'Facetas cerâmicas ultrafinas para um sorriso harmonioso, com planejamento digital e resultados de alto impacto estético.',
    icon: Sparkles,
    colSpan: 'md:col-span-1 lg:col-span-1',
    image: 'https://img.usecurling.com/p/600/600?q=dental%20veneers&color=blue&dpr=2',
  },
  {
    id: 3,
    title: 'Reabilitação Oral',
    description:
      'Tratamentos integrados para casos complexos, recuperando a saúde estrutural, funcional e estética do sistema estomatognático.',
    icon: Stethoscope,
    colSpan: 'md:col-span-1 lg:col-span-1',
    image: 'https://img.usecurling.com/p/600/600?q=dentist%20tools&color=gray&dpr=2',
  },
  {
    id: 4,
    title: 'Odontologia Digital',
    description:
      'Fluxo 100% digital com escaneamento intraoral 3D e impressão de guias cirúrgicos, garantindo tratamentos mais rápidos e previsíveis.',
    icon: Microscope,
    colSpan: 'md:col-span-2 lg:col-span-2',
    image: 'https://img.usecurling.com/p/800/600?q=3d%20dental%20scanner&color=black&dpr=2',
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Carolina M.',
    role: 'Empresária',
    content:
      'A experiência na clínica foi irretocável. O Dr. André conduziu minha reabilitação com lentes de contato com uma maestria incrível. Meu novo sorriso reflete exatamente quem eu sou.',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=12',
  },
  {
    id: 2,
    name: 'Roberto V.',
    role: 'Advogado',
    content:
      'Realizei múltiplos implantes e o processo foi surpreendentemente tranquilo. A infraestrutura tecnológica da clínica e a segurança transmitida pelo doutor fizeram toda a diferença.',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=male&seed=24',
  },
  {
    id: 3,
    name: 'Juliana P.',
    role: 'Arquiteta',
    content:
      'O nível de detalhismo no planejamento digital do meu sorriso foi espetacular. O resultado final ficou extremamente natural. Recomendo como a melhor opção em odontologia estética.',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=36',
  },
]
