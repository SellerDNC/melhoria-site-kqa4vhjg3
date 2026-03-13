import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { projects } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

const CATEGORIES = ['Todos', 'Web', 'Mobile', 'Design']

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('Todos')

  const filteredProjects = projects.filter(
    (p) => activeCategory === 'Todos' || p.category === activeCategory,
  )

  return (
    <div className="container mx-auto px-4 py-16 min-h-screen animate-fade-in-up">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Nosso Portfólio</h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Explore nossos trabalhos mais recentes. Cada projeto é uma história de desafios
          transformados em soluções inovadoras.
        </p>
      </div>

      <div className="flex justify-center mb-12">
        <Tabs defaultValue="Todos" onValueChange={setActiveCategory} className="w-full max-w-fit">
          <TabsList className="h-12 bg-muted/50 p-1">
            {CATEGORIES.map((cat) => (
              <TabsTrigger
                key={cat}
                value={cat}
                className="px-6 h-10 rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm text-sm sm:text-base"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {filteredProjects.map((project) => (
          <Link
            key={project.id}
            to={`/portfolio/${project.id}`}
            className="group block rounded-2xl overflow-hidden bg-card border shadow-sm hover:shadow-xl transition-all duration-500"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              <img
                src={project.image}
                alt={project.title}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                <div className="bg-background text-foreground px-6 py-3 rounded-full font-semibold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  Ver Detalhes <ArrowRight size={18} />
                </div>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {project.category}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground line-clamp-2">{project.description}</p>
            </div>
          </Link>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-24 text-muted-foreground">
          Nenhum projeto encontrado nesta categoria.
        </div>
      )}

      <div className="mt-20 text-center bg-muted/30 rounded-3xl p-12 border">
        <h3 className="text-2xl font-bold mb-4">Tem um projeto em mente?</h3>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
          Vamos trabalhar juntos para criar algo extraordinário para o seu negócio.
        </p>
        <Button size="lg" className="h-14 px-8 text-base" asChild>
          <Link to="/contato">Solicitar Orçamento</Link>
        </Button>
      </div>
    </div>
  )
}
