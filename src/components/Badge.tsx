import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export type BadgeTone = 'yellow' | 'cyan' | 'pink' | 'violet' | 'line'
const TONES: Record<BadgeTone, string> = {
  yellow: 'bg-yellow text-night',
  cyan: 'bg-cyan text-night',
  pink: 'bg-pink-ink text-night',
  violet: 'bg-violet-ink text-night',
  line: 'border border-line-strong text-muted',
}

/* A small mono label: lesson flags, article topics, counts. */
export function Badge({ children, tone = 'yellow', className, icon }: { children: ReactNode; tone?: BadgeTone; className?: string; icon?: ReactNode }) {
  return (
    <span className={cx('inline-flex h-7 items-center gap-1.5 rounded-[9px] px-2.5 font-mono text-[12.5px] font-bold whitespace-nowrap', TONES[tone], className)}>
      {icon}
      {children}
    </span>
  )
}
