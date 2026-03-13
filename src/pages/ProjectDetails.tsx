import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, LayoutDashboard } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { projects } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

const chartConfig = {
  value: {
    label: 'Crescimento',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig

export default function ProjectDetails() {
  const { id } = useParams()
  const projectIndex = projects.findIndex((p) => p.id === id)
  const project = projects[projectIndex]

  if (!project) return <Navigate to="/404" />

  const nextProject = projects[projectIndex + 1] || projects[0]

  return (
    <div className="w-full bg-background animate-fade-in-up">
      {/* Header/Hero */}
      <div className="container mx-auto px-4 py-8 md:py-16">
        <Button variant="ghost" className="mb-8" asChild>
          <Link to="/portfolio">
            <ArrowLeft className="mr-2 h-4 w-4" /> Voltar ao Portfólio
          </Link>
        </Button>
        <div className="flex flex-wrap gap-3 mb-6">
          <Badge variant="secondary" className="text-sm px-4 py-1">
            {project.category}
          </Badge>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-4xl leading-tight">
          {project.title}
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mb-12">
          {project.description}
        </p>

        <div className="w-full aspect-[21/9] md:aspect-[21/9] rounded-2xl overflow-hidden mb-20 shadow-2xl">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24 max-w-5xl mx-auto">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <span className="w-8 h-[2px] bg-primary"></span> O Desafio
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">{project.challenge}</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <span className="w-8 h-[2px] bg-accent"></span> A Solução
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* Chart Section */}
        <div className="bg-muted/30 border rounded-3xl p-8 md:p-12 mb-24 max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-primary/20 p-3 rounded-lg text-primary">
              <LayoutDashboard className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold">Resultados Obtidos</h3>
          </div>

          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <AreaChart
              accessibilityLayer
              data={project.metrics}
              margin={{ top: 20, right: 12, left: 12, bottom: 0 }}
            >
              <defs>
                <linearGradient id="fillValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-value)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-value)" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
              <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="var(--color-value)"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#fillValue)"
              />
            </AreaChart>
          </ChartContainer>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {project.gallery.map((img, idx) => (
            <div key={idx} className="rounded-2xl overflow-hidden aspect-video shadow-lg">
              <img
                src={img}
                alt={`Galeria ${idx + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>

        {/* Bottom Nav */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t pt-12 mt-12 mb-12 gap-6">
          <div className="text-center sm:text-left">
            <p className="text-sm text-muted-foreground uppercase tracking-widest font-semibold mb-2">
              Próximo Projeto
            </p>
            <h4 className="text-2xl font-bold">{nextProject.title}</h4>
          </div>
          <Button size="lg" className="rounded-full h-14 px-8" asChild>
            <Link to={`/portfolio/${nextProject.id}`}>
              Ver Projeto <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
