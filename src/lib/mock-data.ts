import { Layout, Smartphone, Code, PenTool, Megaphone, BarChart } from 'lucide-react'

export const services = [
  {
    id: 1,
    title: 'UI/UX Design',
    description:
      'Criamos interfaces bonitas e intuitivas focadas na melhor experiência do usuário e conversão.',
    icon: Layout,
  },
  {
    id: 2,
    title: 'Desenvolvimento Web',
    description:
      'Aplicações web rápidas, responsivas e escaláveis usando as tecnologias mais modernas.',
    icon: Code,
  },
  {
    id: 3,
    title: 'Desenvolvimento Mobile',
    description: 'Aplicativos nativos e híbridos para iOS e Android que encantam seus clientes.',
    icon: Smartphone,
  },
  {
    id: 4,
    title: 'Identidade Visual',
    description:
      'Marcas fortes e memoráveis que comunicam os valores e o propósito da sua empresa.',
    icon: PenTool,
  },
  {
    id: 5,
    title: 'Marketing Digital',
    description:
      'Estratégias de crescimento para aumentar sua presença online e atrair mais leads.',
    icon: Megaphone,
  },
  {
    id: 6,
    title: 'Consultoria Tech',
    description:
      'Aconselhamento especializado para otimizar seus processos e infraestrutura digital.',
    icon: BarChart,
  },
]

export const projects = [
  {
    id: 'fintech-app',
    title: 'Aplicativo Fintech NeoBank',
    category: 'Mobile',
    image: 'https://img.usecurling.com/p/800/600?q=banking%20app&dpr=2',
    gallery: [
      'https://img.usecurling.com/p/800/600?q=mobile%20interface&color=blue',
      'https://img.usecurling.com/p/800/600?q=finance%20dashboard',
    ],
    description:
      'Um aplicativo bancário moderno focado na geração Z, com transferências instantâneas e controle financeiro gamificado.',
    challenge:
      'O cliente precisava de uma interface que não parecesse um banco tradicional, mas ainda mantivesse total segurança e confiança.',
    solution:
      'Implementamos um design system vibrante com micro-interações fluidas e simplificamos jornadas complexas em fluxos de 3 passos.',
    metrics: [
      { name: 'Jan', value: 1200 },
      { name: 'Fev', value: 2100 },
      { name: 'Mar', value: 3800 },
      { name: 'Abr', value: 5900 },
      { name: 'Mai', value: 8500 },
      { name: 'Jun', value: 12000 },
    ],
  },
  {
    id: 'ecommerce-premium',
    title: 'E-commerce Moda Premium',
    category: 'Web',
    image: 'https://img.usecurling.com/p/800/600?q=fashion%20website&dpr=2',
    gallery: [
      'https://img.usecurling.com/p/800/600?q=clothes%20store',
      'https://img.usecurling.com/p/800/600?q=shopping%20cart',
    ],
    description:
      'Plataforma de e-commerce de alto desempenho para uma marca de roupas de luxo sustentável.',
    challenge:
      'A plataforma anterior era lenta, resultando em alta taxa de abandono de carrinho e baixa retenção de usuários mobile.',
    solution:
      'Reconstruímos o front-end com Next.js e Tailwind, implementando um checkout otimizado e busca inteligente.',
    metrics: [
      { name: 'Jan', value: 400 },
      { name: 'Fev', value: 600 },
      { name: 'Mar', value: 1100 },
      { name: 'Abr', value: 1800 },
      { name: 'Mai', value: 2400 },
      { name: 'Jun', value: 3200 },
    ],
  },
  {
    id: 'saas-dashboard',
    title: 'SaaS Analytics Dashboard',
    category: 'Web',
    image: 'https://img.usecurling.com/p/800/600?q=analytics%20dashboard&color=purple&dpr=2',
    gallery: [
      'https://img.usecurling.com/p/800/600?q=charts%20ui',
      'https://img.usecurling.com/p/800/600?q=data%20visualization',
    ],
    description:
      'Dashboard analítico para gestores de RH acompanharem o engajamento e a satisfação da equipe.',
    challenge:
      'Dados complexos precisavam ser visualizados de forma simples e acionável para usuários não-técnicos.',
    solution:
      'Criamos visualizações de dados interativas com filtros dinâmicos e exportação facilitada de relatórios.',
    metrics: [
      { name: 'Jan', value: 100 },
      { name: 'Fev', value: 300 },
      { name: 'Mar', value: 500 },
      { name: 'Abr', value: 900 },
      { name: 'Mai', value: 1500 },
      { name: 'Jun', value: 2200 },
    ],
  },
  {
    id: 'brand-identity',
    title: 'Rebranding EcoLog',
    category: 'Design',
    image: 'https://img.usecurling.com/p/800/600?q=branding%20mockup&color=green&dpr=2',
    gallery: [
      'https://img.usecurling.com/p/800/600?q=logo%20design',
      'https://img.usecurling.com/p/800/600?q=stationery%20mockup',
    ],
    description:
      'Nova identidade visual para uma startup de logística sustentável e entregas com veículos elétricos.',
    challenge:
      'Transmitir modernidade e velocidade sem perder o foco na sustentabilidade e responsabilidade ambiental.',
    solution:
      'Desenvolvemos uma marca com tipografia dinâmica, cores terrosas contrastando com tons vibrantes, e um logo em formato de folha/caminho.',
    metrics: [
      { name: 'Jan', value: 50 },
      { name: 'Fev', value: 80 },
      { name: 'Mar', value: 150 },
      { name: 'Abr', value: 250 },
      { name: 'Mai', value: 400 },
      { name: 'Jun', value: 650 },
    ],
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Carolina Silva',
    role: 'CEO, NeoBank',
    content:
      'A equipe superou todas as nossas expectativas. O aplicativo que entregaram não é apenas bonito, mas converte usuários incrivelmente bem.',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=1',
  },
  {
    id: 2,
    name: 'Marcos Almeida',
    role: 'Diretor de Marketing, EcoLog',
    content:
      'Trabalhar com eles foi um divisor de águas para a nossa marca. A nova identidade visual nos ajudou a fechar contratos muito maiores.',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=male&seed=2',
  },
  {
    id: 3,
    name: 'Juliana Costa',
    role: 'Fundadora, Moda Premium',
    content:
      'O novo e-commerce é rápido como um foguete. Nossas vendas aumentaram 40% no primeiro mês após o lançamento.',
    avatar: 'https://img.usecurling.com/ppl/thumbnail?gender=female&seed=3',
  },
]
