import type { NavKey } from '../content'
import { cx } from '../lib/cx'

/*
  Hand-drawn line icons for the main menu. One stroke weight, round caps and
  slightly wobbly geometry, like doodles in a notebook margin.
*/
const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export function NavIcon({ name, className }: { name: NavKey; className?: string }) {
  if (name === 'course')
    return (
      <svg viewBox="0 0 180 30" className={cx('h-[30px] w-[180px]', className)} aria-hidden {...common}>
        <path d="M4 15 L18 13.5 L18 16.5 Z" />
        <path d="M18 11 C24 10.5 28 10 34 10 L34 20 C28 20 24 19.5 18 19 Z" />
        <rect x="34" y="8.5" width="112" height="13" rx="3" />
        <rect x="48" y="11" width="44" height="8" rx="1.5" />
        <path d="M53 15h4M60 15h28" strokeWidth="1.2" />
        <circle cx="120" cy="15" r="2.4" />
        <path d="M146 9 L170 9.5 C174 10 175 20 170 20.5 L146 21" />
        <path d="M152 9 L152 21 M162 9.5 L162 20.5" />
        <path d="M128 8.5 L128 3 L142 3.5 L142 8.5" strokeWidth="1.4" />
      </svg>
    )
  if (name === 'lessons')
    return (
      <svg viewBox="0 0 44 36" className={cx('h-[34px] w-[42px]', className)} aria-hidden {...common}>
        <path d="M3 5.5 C14 4 30 4 41 5.5 L40.5 31 C29 32.5 15 32.5 3.5 31 Z" />
        <path d="M10 5 L10 31.5 M34 5 L34 31.5" />
        <path d="M3 12h7M3 19h7M3 26h7M34 12h7M34 19h7M34 26h7" strokeWidth="1.4" />
        <path d="M18 12 L28 18 L18 24.5 Z" />
      </svg>
    )
  if (name === 'articles')
    return (
      <svg viewBox="0 0 40 40" className={cx('size-[38px]', className)} aria-hidden {...common}>
        <path d="M10 6 C10 3 14 2.5 15 5 L15 32 C15 36 9 36.5 8 33 C7 30 10 29 12 30" />
        <path d="M13 3.5 L32 3 C36 3 36.5 8.5 33 9 L30 9" />
        <path d="M30 5 L30 31 C30 35 26 36.5 22 36.5 L12 36.6" />
        <path d="M19 11h7M19 16h8M19 21h6M19 26h8" strokeWidth="1.4" />
      </svg>
    )
  if (name === 'about')
    return (
      <svg viewBox="0 0 44 40" className={cx('h-[38px] w-[42px]', className)} aria-hidden {...common}>
        <path d="M22 2 C24 7 30 8 31 14 C34 11 33 8 33 8 C39 13 41 19 40 25 C39 33 31 38 22 38 C12 38 4 32 4 24 C4 17 9 13 12 9 C12 13 14 15 16 15 C15 9 18 5 22 2 Z" />
        <circle cx="22" cy="25" r="10.5" />
        <path d="M14.5 21.5v7M14.5 25h4M18.5 21.5v7" strokeWidth="1.4" />
        <circle cx="23" cy="25" r="2.6" strokeWidth="1.4" />
        <path d="M27 21.5h4.5M29.2 21.5v7" strokeWidth="1.4" />
      </svg>
    )
  return (
    <svg viewBox="0 0 52 38" className={cx('h-[36px] w-[48px]', className)} aria-hidden {...common}>
      <path d="M4 6 C4 3 7 2 10 2 L27 2 C30 2 32 4 32 7 L32 16 C32 19 30 21 27 21 L14 21 L8 26 L9 21 C6 21 4 19 4 16 Z" />
      <path d="M10 8h16M10 12h12M10 16h14" strokeWidth="1.3" />
      <path d="M24 17 C24 14 26 13 29 13 L44 13 C47 13 49 15 49 18 L49 26 C49 29 47 31 44 31 L43 31 L44 36 L38 31 L29 31 C26 31 24 29 24 26 Z" />
      <path d="M32.5 19 L30 22 L32.5 25 M40.5 19 L43 22 L40.5 25 M38 18.5 L35 25.5" strokeWidth="1.4" />
    </svg>
  )
}
