import { Star } from 'lucide-react'
import { useState } from 'react'

import { AccordionItem } from '../components/Accordion'
import { Annotation } from '../components/Annotation'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { LessonRow } from '../components/LessonRow'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ALL_LESSONS, COURSE, FAQ, HOME, MODULES, RATING_COPY, RATING_PROFILES, type RatingProfileId } from '../content'
import { cx } from '../lib/cx'
import { IMAGES } from '../lib/images'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Course() {
  useDocumentTitle(COURSE.title)
  const [openMods, setOpenMods] = useState<string[]>([MODULES[0].id])
  const [faqOpen, setFaqOpen] = useState<number | null>(0)
  const [ratings, setRatings] = useState<Partial<Record<RatingProfileId, number>>>({})
  const allOpen = openMods.length === MODULES.length

  const rateProfile = (profileId: RatingProfileId, value: number) => setRatings((previous) => ({ ...previous, [profileId]: value }))

  return (
    <>
      <section aria-labelledby="course-title" className="pt-14 lg:pt-20">
        <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading as="h1" size="lg" kicker={COURSE.kicker} title={<span id="course-title">{COURSE.title}</span>} body={COURSE.body} />
          </div>
          <div className="relative">
            <div className="rotate-2 overflow-hidden rounded-[var(--radius-panel)] border-2 border-cyan shadow-[10px_10px_0_var(--color-violet)]">
              <img src={IMAGES.coverCourse} alt="" width={1672} height={941} className="aspect-[1672/941] w-full object-contain" />
            </div>
            <Annotation tone="yellow" className="absolute -bottom-14 left-2 rotate-[-4deg]" arrow="before" bend={-1} arrowClass="-mt-8 -rotate-[25deg]">
              {HOME.freeNote}
            </Annotation>
          </div>
        </Container>
      </section>

      <section aria-labelledby="curriculum" className="pt-32">
        <Container>
          <SectionHeading
            title={<span id="curriculum">{COURSE.curriculumTitle}</span>}
            body={COURSE.curriculumBody}
            action={
              <Button variant="ghost" onClick={() => setOpenMods(allOpen ? [] : MODULES.map((m) => m.id))}>
                {allOpen ? COURSE.collapseAll : COURSE.expandAll}
              </Button>
            }
          />
          <div className="mt-8 flex flex-col gap-4">
            {MODULES.map((m, mi) => {
              const open = openMods.includes(m.id)
              return (
                <AccordionItem
                  key={m.id}
                  open={open}
                  onToggle={() => setOpenMods((p) => (open ? p.filter((x) => x !== m.id) : [...p, m.id]))}
                  title={
                    <>
                      <span className="mr-3 font-mono text-[15px] text-pink-ink">{String(mi + 1).padStart(2, '0')}</span>
                      {m.title}
                    </>
                  }
                  meta={COURSE.moduleMeta(m.blurb)}
                >
                  <ul className="flex flex-col gap-1">
                    {m.lessons.map((l) => (
                      <li key={l.slug}>
                        <LessonRow lesson={l} index={ALL_LESSONS.findIndex((x) => x.slug === l.slug) + 1} locked={false} done={false} skillMode />
                      </li>
                    ))}
                  </ul>
                </AccordionItem>
              )
            })}
          </div>
        </Container>
      </section>

      <section aria-labelledby="profile-ratings" className="pt-28">
        <Container>
          <SectionHeading title={<span id="profile-ratings">{RATING_COPY.title}</span>} />
          <ul className="mt-12 grid gap-10 md:grid-cols-2 lg:max-w-[1000px]">
            {RATING_PROFILES.map((profile, i) => {
              const rating = ratings[profile.id]
              return (
              <li key={profile.id}>
                <Reveal delay={i * 0.08}>
                  <Card tone={i === 1 ? 'yellow' : 'night'} tilt={i === 1 ? 1.2 : -1}>
                    <div className="relative overflow-hidden rounded-[14px] border-2 border-night">
                      <img src={IMAGES[profile.image]} alt={`Potret ${profile.name}`} width={800} height={600} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                    </div>
                    <h3 className="mt-5 font-display text-[30px] font-extrabold">{profile.name}</h3>
                    <div className="mt-4 flex items-center gap-1" role="group" aria-label={`Beri rating untuk ${profile.name}`}>
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          type="button"
                          aria-label={RATING_COPY.ratingLabel(profile.name, value)}
                          aria-pressed={rating === value}
                          onClick={() => rateProfile(profile.id, value)}
                          className={cx(
                            'rounded-md p-1 transition-colors focus-visible:ring-2 focus-visible:ring-yellow focus-visible:outline-none',
                            rating !== undefined && value <= rating ? 'text-yellow' : 'text-muted hover:text-yellow',
                          )}
                        >
                          <Star className={cx('size-8', rating !== undefined && value <= rating && 'fill-current')} aria-hidden />
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 min-h-6 text-[14px] text-muted" role="status">
                      {rating === undefined ? RATING_COPY.prompt : RATING_COPY.feedback(profile.name, rating)}
                    </p>
                  </Card>
                </Reveal>
              </li>
              )
            })}
          </ul>
          <p className="mt-5 text-[14px] text-muted">{RATING_COPY.localOnly}</p>
        </Container>
      </section>

      <section aria-labelledby="faq" className="pt-28">
        <Container narrow>
          <SectionHeading title={<span id="faq">{COURSE.faqTitle}</span>} />
          <div className="mt-10 flex flex-col gap-3">
            {FAQ.map((f, i) => (
              <AccordionItem key={f.q} title={f.q} open={faqOpen === i} onToggle={() => setFaqOpen(faqOpen === i ? null : i)}>
                <p className="text-[17px] leading-relaxed text-muted">{f.a}</p>
              </AccordionItem>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
