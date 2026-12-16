import { cx } from '../lib/cx'

/* A chunky meter with a striped yellow fill. */
export function ProgressBar({ value, max, label, className }: { value: number; max: number; label: string; className?: string }) {
  const pct = max ? Math.round((value / max) * 100) : 0
  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-[14px] font-bold text-yellow">{label}</span>
        <span className="font-mono text-[14px] text-muted">
          {value} of {max}, {pct}%
        </span>
      </div>
      <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className="h-4 overflow-hidden rounded-[8px] border-2 border-line-strong bg-night-deep">
        <div
          className="h-full rounded-[5px] bg-yellow transition-[width] duration-500 ease-[var(--ease-out)]"
          style={{ width: `${pct}%`, backgroundImage: 'repeating-linear-gradient(-45deg, transparent 0 8px, rgb(244 251 251 / 0.35) 8px 14px)' }}
        />
      </div>
    </div>
  )
}
