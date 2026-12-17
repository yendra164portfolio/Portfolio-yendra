import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { ALL_LESSONS, LESSON, MODULES } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function LessonPage() {
  const { slug } = useParams()
  const index = ALL_LESSONS.findIndex((skill) => skill.slug === slug)
  const skill = ALL_LESSONS[index]
  useDocumentTitle(skill ? skill.title : LESSON.notFoundTitle)

  if (!skill) {
    return (
      <Container className="pt-16">
        <EmptyState title={LESSON.notFoundTitle} body={LESSON.notFoundBody} action={<Button to="/course">{LESSON.back}</Button>} />
      </Container>
    )
  }

  const previous = ALL_LESSONS[index - 1]
  const next = ALL_LESSONS[index + 1]

  return (
    <Container className="pt-10 lg:pt-14">
      <Link to="/course" className="inline-flex min-h-10 items-center gap-2 rounded-[10px] font-mono text-[14px] font-bold text-yellow hover:underline">
        <ArrowLeft className="size-4" aria-hidden />
        {LESSON.back}
      </Link>
      <div className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-16">
        <article aria-labelledby="skill-title">
          <Badge tone="line" className="text-paper">{skill.moduleTitle}</Badge>
          <h1 id="skill-title" className="mt-4 font-display text-[40px] leading-[1.04] font-extrabold text-balance text-yellow sm:text-[52px]">
            {skill.title}
          </h1>
          <p className="mt-3 font-hand text-[24px] leading-snug text-cyan">{skill.summary}</p>

          <section aria-labelledby="details-title" className="mt-10">
            <h2 id="details-title" className="font-display text-[28px] font-extrabold text-paper">
              {LESSON.notesTitle}
            </h2>
            <div className="prose-wild mt-4">
              {skill.notes.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>

          <section aria-labelledby="application-title" className="mt-10 rounded-[var(--radius-card)] border-2 border-yellow bg-night-2 p-6 sm:p-8">
            <h2 id="application-title" className="font-display text-[24px] font-extrabold text-yellow">
              {LESSON.takeawaysTitle}
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {skill.takeaways.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[17.5px]">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-cyan" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <nav aria-label={LESSON.navLabel} className="mt-12 grid gap-4 sm:grid-cols-2">
            {previous ? (
              <Link to={`/course/lessons/${previous.slug}`} className="group flex min-h-20 items-center gap-2 rounded-[var(--radius-card)] border-2 border-line px-5 py-4 hover:border-yellow">
                <ArrowLeft className="size-4 shrink-0 text-muted" aria-hidden />
                <span className="font-display text-[17px] font-extrabold text-paper group-hover:text-yellow">{previous.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link to={`/course/lessons/${next.slug}`} className="group flex min-h-20 items-center justify-end gap-2 rounded-[var(--radius-card)] border-2 border-line px-5 py-4 text-right hover:border-yellow">
                <span className="font-display text-[17px] font-extrabold text-paper group-hover:text-yellow">{next.title}</span>
                <ArrowRight className="size-4 shrink-0 text-muted" aria-hidden />
              </Link>
            )}
          </nav>
        </article>

        <aside aria-labelledby="skills-list-title" className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-[var(--radius-card)] border-2 border-line bg-night-2/70 p-4">
            <h2 id="skills-list-title" className="px-2 pt-1 font-display text-[22px] font-extrabold text-yellow">
              {LESSON.sidebarTitle}
            </h2>
            <div className="mt-4 flex max-h-none flex-col gap-4 lg:max-h-[calc(100svh-120px)] lg:overflow-y-auto lg:pr-1">
              {MODULES.map((module, moduleIndex) => (
                <section key={module.id} aria-label={module.title}>
                  <h3 className="px-2 font-mono text-[13px] font-bold text-pink-ink">
                    {String(moduleIndex + 1).padStart(2, '0')} {module.title}
                  </h3>
                  <ul className="mt-1 flex flex-col">
                    {module.lessons.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to={`/course/lessons/${item.slug}`}
                          aria-current={item.slug === skill.slug ? 'page' : undefined}
                          className={cx(
                            'block rounded-[12px] px-3 py-2 text-[14px] font-semibold transition-colors',
                            item.slug === skill.slug ? 'bg-yellow text-night' : 'text-muted hover:bg-night-3/60 hover:text-paper',
                          )}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </Container>
  )
}
