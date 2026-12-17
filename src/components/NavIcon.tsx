import type { NavKey } from '../content'
import { cx } from '../lib/cx'

/* Hand-drawn line icons for each section of the portfolio navigation. */
const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export function NavIcon({ name, className }: { name: NavKey; className?: string }) {
  if (name === 'course')
    return (
      <svg viewBox="0 0 44 40" className={cx('h-[36px] w-[42px]', className)} aria-hidden {...common}>
        <path d="M5 15 C5 13 7 12 9 12 H35 C37 12 39 14 39 16 V31 C39 33 37 35 35 35 H9 C7 35 5 33 5 31 Z" />
        <path d="M15 12 V8 C15 6 17 5 19 5 H25 C27 5 29 6 29 8 V12" />
        <path d="M5 21 C14 24 30 24 39 21" />
        <rect x="18" y="19" width="8" height="5" rx="1.5" />
      </svg>
    )
  if (name === 'lessons')
    return (
      <svg viewBox="0 0 44 36" className={cx('h-[34px] w-[42px]', className)} aria-hidden {...common}>
        <path d="M4 13 C4 11 6 10 8 10 H36 C38 10 40 12 40 14 V31 C40 33 38 34 36 34 H8 C6 34 4 32 4 30 Z" />
        <path d="M14 10 V7 C14 5 16 4 18 4 H26 C28 4 30 5 30 7 V10" />
        <path d="M4 19 H40 M19 19 V23 H25 V19" />
        <path d="M11 16 H15 M29 16 H33" strokeWidth="1.4" />
      </svg>
    )
  if (name === 'articles')
    return (
      <svg viewBox="0 0 44 40" className={cx('size-[38px]', className)} aria-hidden {...common}>
        <rect x="4" y="5" width="36" height="30" rx="3" />
        <circle cx="29" cy="13" r="3" />
        <path d="M7 30 L17 20 L23 26 L27 22 L37 31" />
        <path d="M8 9 H17" strokeWidth="1.4" />
      </svg>
    )
  if (name === 'about')
    return (
      <svg viewBox="0 0 44 40" className={cx('h-[38px] w-[42px]', className)} aria-hidden {...common}>
        <circle cx="22" cy="12" r="7" />
        <path d="M8 35 C9 26 14 22 22 22 C30 22 35 26 36 35" />
        <path d="M14 28 C16 31 18.5 32.5 22 32.5 C25.5 32.5 28 31 30 28" strokeWidth="1.4" />
      </svg>
    )
  return (
    <svg viewBox="0 0 52 38" className={cx('h-[36px] w-[48px]', className)} aria-hidden {...common}>
      <rect x="4" y="6" width="44" height="27" rx="4" />
      <path d="M5 10 L24 23 C25.5 24 26.5 24 28 23 L47 10" />
      <path d="M5 31 L18 20 M47 31 L34 20" strokeWidth="1.4" />
    </svg>
  )
}
