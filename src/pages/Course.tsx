import { Check, Play, Sparkles } from 'lucide-react'
import { useState } from 'react'

import { AccordionItem } from '../components/Accordion'
import { Annotation } from '../components/Annotation'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { EnrolModal } from '../components/EnrolModal'
import { LessonRow } from '../components/LessonRow'
import { ProgressBar } from '../components/ProgressBar'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ALL_LESSONS, COURSE, COURSE_MINUTES, FAQ, HOME, MODULES, PLANS, type Plan } from '../content'
import { cx } from '../lib/cx'
import { IMAGES } from '../lib/images'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Course() {
  useDocumentTitle(COURSE.title)
  const { done, enrolment } = useStore()
  const [openMods, setOpenMods] = useState<string[]>([MODULES[0].id])
  const [faqOpen, setFaqOpen] = useState<number | null>(0)
  const [enrolPlan, setEnrolPlan] = useState<Plan['id'] | null>(null)
  const allOpen = openMods.length === MODULES.length
  const doneCount = ALL_LESSONS.filter((l) => done.includes(l.slug)).length

  return (
    <>
      <section aria-labelledby="course-title" className="pt-14 lg:pt-20">
        <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading as="h1" size="lg" kicker={COURSE.kicker} title={<span id="course-title">{COURSE.title}</span>} body={COURSE.body} />
            <div className="mt-8 flex flex-wrap gap-4">
              {enrolment ? (
                <Button to={`/course/lessons/${ALL_LESSONS[0].slug}`} icon={<Play className="size-4.5" aria-hidden />}>
                  {COURSE.startCta}
                </Button>
              ) : (
                <Button onClick={() => setEnrolPlan('studio')}>{COURSE.ctaPrimary}</Button>
              )}
              {!enrolment && (
                <Button to={`/course/lessons/${ALL_LESSONS[0].slug}`} variant="outline" icon={<Play className="size-4.5" aria-hidden />}>
                  {COURSE.ctaSecondary}
                </Button>
              )}
            </div>
            <ul className="mt-10 flex flex-wrap gap-3">
              {COURSE.facts(ALL_LESSONS.length, MODULES.length, COURSE_MINUTES).map((t) => (
                <li key={t}>
                  <Badge tone="line" className="h-9 px-3.5 text-[13.5px] text-paper">
                    {t}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="rotate-2 overflow-hidden rounded-[var(--radius-panel)] border-2 border-cyan shadow-[10px_10px_0_var(--color-violet)]">
              <img src={IMAGES.coverCourse} alt="" width={1280} height={853} className="aspect-[4/3] w-full object-cover" />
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
          {enrolment && (
            <p className="mt-6 inline-flex items-center gap-2 rounded-[14px] border-2 border-palm px-4 py-2 font-display text-[17px] font-extrabold text-palm" role="status">
              <Sparkles className="size-5" aria-hidden />
              {COURSE.enrolledNote}
            </p>
          )}
          <ProgressBar className="mt-8 max-w-[560px]" value={doneCount} max={ALL_LESSONS.length} label={COURSE.progressLabel} />
          <div className="mt-8 flex flex-col gap-4">
            {MODULES.map((m, mi) => {
              const open = openMods.includes(m.id)
              const modDone = m.lessons.filter((l) => done.includes(l.slug)).length
              const mins = m.lessons.reduce((s, l) => s + l.minutes, 0)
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
                  meta={COURSE.moduleMeta(m.blurb, m.lessons.length, mins, modDone)}
                >
                  <ul className="flex flex-col gap-1">
                    {m.lessons.map((l) => (
                      <li key={l.slug}>
                        <LessonRow lesson={l} index={ALL_LESSONS.findIndex((x) => x.slug === l.slug) + 1} locked={!l.free && !enrolment} done={done.includes(l.slug)} />
                      </li>
                    ))}
                  </ul>
                </AccordionItem>
              )
            })}
          </div>
        </Container>
      </section>

      <section aria-labelledby="pricing" className="pt-28">
        <Container>
          <SectionHeading title={<span id="pricing">{COURSE.pricingTitle}</span>} />
          <ul className="mt-12 grid gap-10 md:grid-cols-2 lg:max-w-[1000px]">
            {PLANS.map((p, i) => (
              <li key={p.id}>
                <Reveal delay={i * 0.08}>
                  <Card tone={p.featured ? 'yellow' : 'night'} tilt={p.featured ? 1.2 : -1}>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[30px] font-extrabold">{p.name}</h3>
                      {p.featured && <Badge tone="pink">{COURSE.featuredBadge}</Badge>}
                    </div>
                    <p className="mt-2 font-display text-[56px] leading-none font-extrabold">${p.price}</p>
                    <p className={cx('mt-2 font-mono text-[14px] font-bold', p.featured ? 'text-night/80' : 'text-muted')}>{p.note}</p>
                    <ul className="mt-6 flex flex-col gap-2.5">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-[17px] font-semibold">
                          <Check className={cx('mt-0.5 size-5 shrink-0', p.featured ? 'text-night' : 'text-cyan')} strokeWidth={3} aria-hidden />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="mt-8 w-full"
                      variant={p.featured ? 'cyan' : 'primary'}
                      disabled={!!enrolment}
                      onClick={() => setEnrolPlan(p.id)}
                      aria-label={enrolment ? undefined : COURSE.enrolPlan(p.name)}
                    >
                      {enrolment ? COURSE.enrolledButton : COURSE.ctaPrimary}
                    </Button>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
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

      <EnrolModal open={enrolPlan !== null} plan={enrolPlan ?? 'studio'} onClose={() => setEnrolPlan(null)} />
    </>
  )
}
