import { ArrowRight, Check, Lock, Play } from 'lucide-react'
import { Link } from 'react-router'

import { COURSE, type Lesson } from '../content'
import { cx } from '../lib/cx'
import { Badge } from './Badge'

/* One lesson in a module list: number, title, duration and its state (free, locked, done, current). */
export function LessonRow({ lesson, index, locked, done, current, compact, skillMode = false }: { lesson: Lesson; index: number; locked: boolean; done: boolean; current?: boolean; compact?: boolean; skillMode?: boolean }) {
  return (
    <Link
      to={`/course/lessons/${lesson.slug}`}
      aria-current={current ? 'page' : undefined}
      className={cx(
        'group flex min-h-14 items-center gap-3 rounded-[16px] px-3 py-2.5 transition-colors sm:gap-4',
        current ? 'bg-yellow text-night' : 'text-paper hover:bg-night-3/60',
      )}
    >
      <span className={cx('round flex size-9 shrink-0 items-center justify-center rounded-full border-2 font-mono text-[13px] font-bold', done ? 'border-palm bg-palm text-night' : current ? 'border-night' : 'border-line-strong text-muted')}>
        {done ? <Check className="size-4.5" strokeWidth={3} aria-label={COURSE.doneLabel} /> : String(index).padStart(2, '0')}
      </span>
      <span className="min-w-0 flex-1">
        <span className={cx('block leading-snug font-bold', compact ? 'text-[15.5px]' : 'text-[17px]')}>{lesson.title}</span>
        {!compact && <span className={cx('mt-0.5 block text-[14.5px]', current ? 'text-night/80' : 'text-muted')}>{lesson.summary}</span>}
      </span>
      {skillMode ? (
        <ArrowRight className={cx('size-5 shrink-0', current ? 'text-night' : 'text-cyan')} aria-hidden />
      ) : (
        <>
          {lesson.free && !current && <Badge tone="cyan">{COURSE.freeBadge}</Badge>}
          <span className={cx('flex shrink-0 items-center gap-1.5 font-mono text-[13px]', current ? 'text-night' : 'text-muted')}>
            {locked ? <Lock className="size-4" aria-label={COURSE.lockedLabel} /> : <Play className="size-4" aria-hidden />}
            {lesson.minutes} mnt
          </span>
        </>
      )}
    </Link>
  )
}
