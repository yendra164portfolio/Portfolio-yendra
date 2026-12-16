import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

import { MENU, NAV } from '../content'
import { cx } from '../lib/cx'
import { useFocusTrap } from '../lib/useFocusTrap'
import { Logo } from './Logo'
import { NavIcon } from './NavIcon'
import { Squiggle } from './Scribble'

const isActive = (to: string, pathname: string, key: string) => {
  if (key === 'lessons') return pathname.startsWith('/course/lessons')
  if (key === 'course') return pathname === '/course'
  return pathname === to || pathname.startsWith(to + '/')
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  return (
    <header className="relative z-40">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 pt-6 sm:px-8 lg:px-12 xl:px-[120px] xl:pt-11">
        <Logo />
        <nav aria-label={MENU.label} className="hidden lg:block">
          <ul className="flex items-end gap-4 xl:gap-9">
            {NAV.map((item) => {
              const active = isActive(item.to, pathname, item.key)
              return (
                <li key={item.key}>
                  <NavLink
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className="group relative flex flex-col items-center gap-2 rounded-[12px] px-1.5 pt-1 pb-2 text-yellow"
                  >
                    <span className="flex h-[38px] items-end transition-transform duration-200 ease-[var(--ease-spring)] group-hover:-translate-y-1 group-hover:-rotate-3">
                      <NavIcon name={item.key} className={item.key === 'course' ? 'w-[130px] xl:w-[180px]' : undefined} />
                    </span>
                    <span className="font-mono text-[13px] font-bold whitespace-nowrap italic xl:text-[15px]">{item.label}</span>
                    <Squiggle className={cx('absolute inset-x-1 -bottom-1 h-2 text-paper transition-opacity', active ? 'opacity-100' : 'opacity-0 group-hover:opacity-60')} />
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={MENU.open}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex size-12 items-center justify-center rounded-[14px] border-2 border-yellow text-yellow lg:hidden"
        >
          <Menu className="size-6" aria-hidden />
        </button>
      </div>
      <AnimatePresence>{open && <Drawer onClose={() => setOpen(false)} pathname={pathname} />}</AnimatePresence>
    </header>
  )
}

function Drawer({ onClose, pathname }: { onClose: () => void; pathname: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(ref, true, onClose)
  return (
    <div className="fixed inset-0 z-[70] lg:hidden">
      <motion.div className="absolute inset-0 bg-night-deep/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} aria-hidden />
      <motion.div
        ref={ref}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={MENU.label}
        tabIndex={-1}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 right-0 flex w-[min(100%,420px)] flex-col overflow-y-auto bg-night px-6 pt-6 pb-10 shadow-lift focus:outline-none"
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button type="button" onClick={onClose} aria-label={MENU.close} className="inline-flex size-12 items-center justify-center rounded-[14px] border-2 border-yellow text-yellow">
            <X className="size-6" aria-hidden />
          </button>
        </div>
        <ul className="mt-10 flex flex-col gap-2">
          {NAV.map((item, i) => {
            const active = isActive(item.to, pathname, item.key)
            return (
              <motion.li key={item.key} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 * i + 0.1 }}>
                <NavLink
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={cx('flex min-h-16 items-center gap-4 rounded-[18px] px-4 py-3 text-yellow', active ? 'bg-night-2' : 'hover:bg-night-2')}
                >
                  <span className="flex w-14 justify-center">
                    <NavIcon name={item.key} className={item.key === 'course' ? 'w-[56px]' : undefined} />
                  </span>
                  <span className="font-mono text-[18px] font-bold italic">{item.label}</span>
                </NavLink>
              </motion.li>
            )
          })}
        </ul>
      </motion.div>
    </div>
  )
}
