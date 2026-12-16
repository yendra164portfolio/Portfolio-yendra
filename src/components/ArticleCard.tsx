import { Link } from 'react-router'

import { ARTICLES_PAGE, type Article } from '../content'
import { cx } from '../lib/cx'
import { IMAGES } from '../lib/images'
import { Badge } from './Badge'

export const formatDate = (iso: string) => new Date(iso + 'T12:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })

const TAG_TONE = { Warna: 'pink', Tipografi: 'yellow', 'Tata letak': 'cyan', Animasi: 'violet', Karier: 'yellow' } as const

/* An article teaser: tilted cover, topic, title and excerpt. The whole card is one link. */
export function ArticleCard({ article, tilt = 0, className, headingLevel = 'h3' }: { article: Article; tilt?: number; className?: string; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <article className={cx('group relative flex flex-col', className)}>
      <div className="overflow-hidden rounded-[var(--radius-card)] border-2 border-line-strong shadow-[6px_6px_0_var(--color-night-deep)] transition-[transform,box-shadow] duration-300 ease-[var(--ease-spring)] group-hover:-translate-y-1 group-hover:shadow-[8px_8px_0_var(--color-pink)] group-has-[:focus-visible]:shadow-[8px_8px_0_var(--color-pink)]" style={{ rotate: `${tilt}deg` }}>
        <img src={IMAGES[article.cover]} alt="" width={1280} height={853} loading="lazy" className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="mt-5 flex items-center gap-3">
        <Badge tone={TAG_TONE[article.tag]}>{article.tag}</Badge>
        <span className="font-mono text-[13px] text-muted">{ARTICLES_PAGE.readTime(article.minutes)}</span>
      </div>
      <H className="mt-1.5 font-display text-[25px] leading-[1.1] font-extrabold text-balance text-paper">
        <Link to={`/articles/${article.slug}`} className="block rounded-[6px] py-2 after:absolute after:inset-0 after:content-[''] group-hover:text-yellow">
          {article.title}
        </Link>
      </H>
      <p className="mt-2 text-[16.5px] leading-relaxed text-muted">{article.excerpt}</p>
      <p className="mt-3 font-mono text-[13px] text-faint">{formatDate(article.date)}</p>
    </article>
  )
}
