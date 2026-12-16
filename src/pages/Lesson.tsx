import { ArrowLeft, ArrowRight, Check, Loader2, Lock, Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'

import { Annotation } from '../components/Annotation'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { EnrolModal } from '../components/EnrolModal'
import { LessonRow } from '../components/LessonRow'
import { ProgressBar } from '../components/ProgressBar'
import { ALL_LESSONS, COURSE, LESSON, MODULES } from '../content'
import { cx } from '../lib/cx'
import { IMAGES, type ImageKey } from '../lib/images'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const POSTERS: ImageKey[] = ['coverCourse', 'coverColour', 'coverType', 'coverGrids', 'coverMotion']
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export function LessonPage() {
  const { slug } = useParams()
  const index = ALL_LESSONS.findIndex((l) => l.slug === slug)
  const lesson = ALL_LESSONS[index]
  useDocumentTitle(lesson ? lesson.title : LESSON.notFoundTitle)
  const { enrolment, done, toggleDone } = useStore()
  const [enrolOpen, setEnrolOpen] = useState(false)

  if (!lesson) {
    return (
      <Container className="pt-16">
        <EmptyState title={LESSON.notFoundTitle} body={LESSON.notFoundBody} action={<Button to="/course">{LESSON.back}</Button>} />
      </Container>
    )
  }

  const locked = !lesson.free && !enrolment
  const isDone = done.includes(lesson.slug)
  const prev = ALL_LESSONS[index - 1]
  const next = ALL_LESSONS[index + 1]
  const modIndex = MODULES.findIndex((m) => m.id === lesson.moduleId)
  const doneCount = ALL_LESSONS.filter((l) => done.includes(l.slug)).length

  return (
    <Container className="pt-10 lg:pt-14">
      <Link to="/course" className="inline-flex min-h-10 items-center gap-2 rounded-[10px] font-mono text-[14px] font-bold text-yellow hover:underline">
        <ArrowLeft className="size-4" aria-hidden />
        {LESSON.back}
      </Link>
      <div className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px] xl:gap-16">
        <article aria-labelledby="lesson-title">
          <Player key={lesson.slug} poster={POSTERS[modIndex % POSTERS.length]} minutes={lesson.minutes} locked={locked} onUnlock={() => setEnrolOpen(true)} />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Badge tone="line" className="text-paper">
              {String(modIndex + 1).padStart(2, '0')} {lesson.moduleTitle}
            </Badge>
            {lesson.free && <Badge tone="cyan">{COURSE.freeBadge}</Badge>}
            <span className="font-mono text-[13.5px] text-muted">{lesson.minutes} menit</span>
          </div>
          <h1 id="lesson-title" className="mt-4 font-display text-[40px] leading-[1.04] font-extrabold text-balance text-yellow sm:text-[52px]">
            {lesson.title}
          </h1>
          <p className="mt-3 font-hand text-[24px] leading-snug text-cyan">{lesson.summary}</p>

          {!locked && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button variant={isDone ? 'outline' : 'primary'} onClick={() => toggleDone(lesson.slug)} icon={<Check className="size-5" strokeWidth={3} aria-hidden />} aria-pressed={isDone}>
                {isDone ? LESSON.markUndone : LESSON.markDone}
              </Button>
              {isDone && <Annotation tone="pink" className="-rotate-3">{COURSE.doneLabel}!</Annotation>}
            </div>
          )}

          <section aria-labelledby="notes-title" className="mt-12">
            <h2 id="notes-title" className="font-display text-[28px] font-extrabold text-paper">
              {LESSON.notesTitle}
            </h2>
            <div className={cx('relative mt-4', locked && 'max-h-[180px] overflow-hidden')}>
              <div className="prose-wild">
                {lesson.notes.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {locked && <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-night to-transparent" aria-hidden />}
            </div>
          </section>

          {!locked && (
            <section aria-labelledby="take-title" className="mt-10 rounded-[var(--radius-card)] border-2 border-yellow bg-night-2 p-6 sm:p-8">
              <h2 id="take-title" className="font-display text-[24px] font-extrabold text-yellow">
                {LESSON.takeawaysTitle}
              </h2>
              <ol className="mt-4 flex flex-col gap-3">
                {lesson.takeaways.map((t, i) => (
                  <li key={t} className="flex items-start gap-3 text-[17.5px]">
                    <span className="round flex size-8 shrink-0 items-center justify-center rounded-full bg-pink font-mono text-[13px] font-bold text-night">{i + 1}</span>
                    <span className="pt-0.5">{t}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <nav aria-label={LESSON.navLabel} className="mt-12 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link to={`/course/lessons/${prev.slug}`} className="group flex min-h-20 flex-col justify-center rounded-[var(--radius-card)] border-2 border-line px-5 py-4 hover:border-yellow">
                <span className="flex items-center gap-1.5 font-mono text-[13px] font-bold text-muted">
                  <ArrowLeft className="size-4" aria-hidden />
                  {LESSON.prev}
                </span>
                <span className="mt-1 font-display text-[19px] font-extrabold text-paper group-hover:text-yellow">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={`/course/lessons/${next.slug}`} className="group flex min-h-20 flex-col items-end justify-center rounded-[var(--radius-card)] border-2 border-line px-5 py-4 text-right hover:border-yellow">
                <span className="flex items-center gap-1.5 font-mono text-[13px] font-bold text-muted">
                  {LESSON.next}
                  <ArrowRight className="size-4" aria-hidden />
                </span>
                <span className="mt-1 font-display text-[19px] font-extrabold text-paper group-hover:text-yellow">{next.title}</span>
              </Link>
            )}
          </nav>
        </article>

        <aside aria-labelledby="side-title" className="lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-[var(--radius-card)] border-2 border-line bg-night-2/70 p-4">
            <h2 id="side-title" className="px-2 pt-1 font-display text-[22px] font-extrabold text-yellow">
              {LESSON.sidebarTitle}
            </h2>
            <ProgressBar className="mt-3 px-2" value={doneCount} max={ALL_LESSONS.length} label={COURSE.progressLabel} />
            <div className="mt-4 flex max-h-none flex-col gap-4 lg:max-h-[calc(100svh-220px)] lg:overflow-y-auto lg:pr-1">
              {MODULES.map((m, mi) => (
                <div key={m.id}>
                  <h3 className="px-2 font-mono text-[13px] font-bold text-pink-ink">
                    {String(mi + 1).padStart(2, '0')} {m.title}
                  </h3>
                  <ul className="mt-1 flex flex-col">
                    {m.lessons.map((l) => (
                      <li key={l.slug}>
                        <LessonRow compact lesson={l} index={ALL_LESSONS.findIndex((x) => x.slug === l.slug) + 1} locked={!l.free && !enrolment} done={done.includes(l.slug)} current={l.slug === lesson.slug} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
      <EnrolModal open={enrolOpen} onClose={() => setEnrolOpen(false)} />
    </Container>
  )
}

/*
  Demo player: a poster, a play button and a scrubbable progress bar driven
  by a timer. Replace with your video host's embed in the lesson data.
*/
function Player({ poster, minutes, locked, onUnlock }: { poster: ImageKey; minutes: number; locked: boolean; onUnlock: () => void }) {
  const total = minutes * 60
  const [state, setState] = useState<'idle' | 'loading' | 'playing' | 'paused'>('idle')
  const [t, setT] = useState(0)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (state !== 'playing') return
    timer.current = window.setInterval(() => setT((x) => (x + 4 >= total ? total : x + 4)), 250)
    return () => window.clearInterval(timer.current)
  }, [state, total])
  useEffect(() => {
    if (t >= total && state === 'playing') setState('paused')
  }, [t, total, state])

  const toggle = () => {
    if (state === 'playing') return setState('paused')
    if (state === 'idle') {
      setState('loading')
      window.setTimeout(() => setState('playing'), 700)
      return
    }
    if (t >= total) setT(0)
    setState('playing')
  }

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-panel)] border-2 border-cyan bg-night-deep shadow-[8px_8px_0_var(--color-pink)]">
      <img src={IMAGES[poster]} alt="" width={1280} height={853} className={cx('aspect-video w-full object-cover transition-[filter] duration-500', (locked || state === 'idle') && 'brightness-[0.55]', locked && 'blur-[3px]')} />
      {locked ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <Lock className="size-9 text-yellow" aria-hidden />
          <p className="font-display text-[24px] font-extrabold text-yellow sm:text-[30px]">{LESSON.lockedTitle}</p>
          <p className="hidden max-w-[420px] font-hand text-[20px] text-cyan sm:block">{LESSON.lockedBody}</p>
          <Button onClick={onUnlock} className="mt-2">
            {LESSON.lockedCta}
          </Button>
        </div>
      ) : (
        <>
          {state !== 'playing' && state !== 'paused' && (
            <button type="button" onClick={toggle} aria-label={state === 'loading' ? LESSON.loading : LESSON.play} className="absolute inset-0 flex items-center justify-center">
              <span className="round flex size-20 items-center justify-center rounded-full bg-yellow text-night shadow-[5px_5px_0_var(--color-pink)] transition-transform duration-200 hover:scale-110 sm:size-24">
                {state === 'loading' ? <Loader2 className="size-9 animate-spin" aria-hidden /> : <Play className="ml-1 size-9 fill-night" aria-hidden />}
              </span>
            </button>
          )}
          {(state === 'playing' || state === 'paused') && (
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-night-deep/95 to-transparent px-4 pt-10 pb-3 sm:gap-4 sm:px-5">
              <button type="button" onClick={toggle} aria-label={state === 'playing' ? LESSON.pause : LESSON.play} className="round flex size-11 shrink-0 items-center justify-center rounded-full bg-yellow text-night">
                {state === 'playing' ? <Pause className="size-5 fill-night" aria-hidden /> : <Play className="ml-0.5 size-5 fill-night" aria-hidden />}
              </button>
              <input
                type="range"
                min={0}
                max={total}
                step={1}
                value={t}
                onChange={(e) => setT(Number(e.target.value))}
                aria-label={LESSON.seek}
                aria-valuetext={LESSON.time(fmt(t), fmt(total))}
                className="h-2 min-w-0 flex-1 cursor-pointer accent-[var(--color-yellow)]"
              />
              <span className="shrink-0 font-mono text-[13px] font-bold text-paper tabular-nums">
                {fmt(t)} / {fmt(total)}
              </span>
            </div>
          )}
          {state === 'idle' && <p className="absolute top-4 left-5 hidden font-hand text-[18px] text-paper sm:block">{LESSON.videoNote}</p>}
        </>
      )}
    </div>
  )
}
