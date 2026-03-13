import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Curriculum } from '@/components/sections/Curriculum'
import { Treatments } from '@/components/sections/Treatments'
import { Testimonials } from '@/components/sections/Testimonials'
import { Cta } from '@/components/sections/Cta'

export default function Index() {
  return (
    <div className="flex flex-col w-full overflow-hidden bg-background">
      <Hero />
      <About />
      <Curriculum />
      <Treatments />
      <Testimonials />
      <Cta />
    </div>
  )
}
