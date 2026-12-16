import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, type ReactNode } from 'react'

import { cx } from '../lib/cx'

/* One disclosure row. The parent owns open state so it can expand all. */
export function AccordionItem({ title, meta, open, onToggle, children, className }: { title: ReactNode; meta?: ReactNode; open: boolean; onToggle: () => void; children: ReactNode; className?: string }) {
  const id = useId()
  return (
    <div className={cx('rounded-[var(--radius-card)] border-2 border-line bg-night-2/60', open && 'border-line-strong', className)}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="flex min-h-16 w-full items-center gap-4 rounded-[var(--radius-card)] px-5 py-4 text-left focus-visible:outline-offset-[-3px] sm:px-6"
        >
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="font-display text-[20px] leading-tight font-extrabold text-paper sm:text-[22px]">{title}</span>
            {meta && <span className="text-[14.5px] text-muted">{meta}</span>}
          </span>
          <span className={cx('round flex size-10 shrink-0 items-center justify-center rounded-full bg-yellow text-night transition-transform duration-300', open && 'rotate-45')}>
            <Plus className="size-5" strokeWidth={2.8} aria-hidden />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={id} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <div className="px-5 pb-5 sm:px-6">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
