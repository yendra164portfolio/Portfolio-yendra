import { ArrowLeft } from 'lucide-react'

import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { EXPERIENCE } from '../content'
import { IMAGES } from '../lib/images'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Experience() {
  useDocumentTitle(EXPERIENCE.title)

  return (
    <section aria-labelledby="experience-title" className="pt-14 pb-24 lg:pt-20">
      <Container>
        <SectionHeading
          as="h1"
          size="lg"
          kicker="Perjalanan saya"
          title={<span id="experience-title">{EXPERIENCE.title}</span>}
          body={EXPERIENCE.intro}
        />

        <div className="mt-16 space-y-20">
          <ExperienceSection id="projects" title={EXPERIENCE.projectsTitle} items={EXPERIENCE.projects} />
          <ExperienceSection id="internship" title={EXPERIENCE.internshipTitle} items={EXPERIENCE.internship} />
        </div>

        <div className="mt-14">
          <Button to="/course" variant="outline" icon={<ArrowLeft className="size-5" aria-hidden />}>
            {EXPERIENCE.backToSkills}
          </Button>
        </div>
      </Container>
    </section>
  )
}

function ExperienceSection({ id, title, items }: { id: string; title: string; items: typeof EXPERIENCE.projects }) {
  return (
    <section aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="font-display text-[32px] leading-tight font-extrabold text-yellow sm:text-[40px]">
        {title}
      </h2>
      <ul className="mt-8 grid gap-8">
        {items.map((item) => (
          <li key={item.title}>
            <Card className="grid gap-6 md:grid-cols-[minmax(0,0.9fr)_1.1fr] md:items-center">
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[var(--radius-control)] bg-night-deep p-3">
                <img src={IMAGES[item.image]} alt={item.alt} loading="lazy" className="max-h-full w-full object-contain" />
              </div>
              <div>
                <h3 className="font-display text-[25px] leading-snug font-extrabold text-cyan sm:text-[30px]">{item.title}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-muted">{item.description}</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  )
}
