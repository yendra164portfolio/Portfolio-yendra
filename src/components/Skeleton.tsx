import { cx } from '../lib/cx'

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cx('animate-pulse rounded-[12px] bg-night-3/70', className)} />
}

/* The loading shape of an ArticleCard. */
export function ArticleCardSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-hidden>
      <Skeleton className="aspect-[3/2] w-full rounded-[var(--radius-card)]" />
      <Skeleton className="h-5 w-24" />
      <Skeleton className="h-8 w-4/5" />
      <Skeleton className="h-5 w-full" />
    </div>
  )
}
