import { ArrowLeft, Heart, Link2 } from 'lucide-react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Fragment } from 'react'
import { Link, useParams } from 'react-router'

import { Annotation } from '../components/Annotation'
import { ArticleCard, formatDate } from '../components/ArticleCard'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { NewsletterForm } from '../components/NewsletterForm'
import { useToast } from '../components/Toast'
import { TornPortrait } from '../components/TornPortrait'
import { ARTICLE_PAGE, ARTICLES, ARTICLES_PAGE, NEWSLETTER, SITE, type Block } from '../content'
import { cx } from '../lib/cx'
import { IMAGES } from '../lib/images'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function ArticlePage() {
  const { slug } = useParams()
  const article = ARTICLES.find((a) => a.slug === slug)
  useDocumentTitle(article ? article.title : ARTICLE_PAGE.notFoundTitle)
  const { liked, toggleLiked } = useStore()
  const toast = useToast()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26 })

  if (!article) {
    return (
      <Container className="pt-16">
        <EmptyState title={ARTICLE_PAGE.notFoundTitle} body={ARTICLE_PAGE.notFoundBody} action={<Button to="/articles">{ARTICLE_PAGE.back}</Button>} />
      </Container>
    )
  }

  const isLiked = liked.includes(article.slug)
  const related = ARTICLES.filter((a) => a.slug !== article.slug && a.tag === article.tag).concat(ARTICLES.filter((a) => a.slug !== article.slug && a.tag !== article.tag)).slice(0, 2)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast(ARTICLE_PAGE.copied)
    } catch {
      toast(window.location.href)
    }
  }

  return (
    <>
      <motion.div className="fixed inset-x-0 top-0 z-50 h-1.5 origin-left bg-pink" style={{ scaleX }} aria-hidden />
      <article aria-labelledby="article-title">
        <Container narrow className="pt-10 lg:pt-14">
          <div className="mx-auto max-w-[680px]">
          <Link to="/articles" className="inline-flex min-h-10 items-center gap-2 rounded-[10px] font-mono text-[14px] font-bold text-yellow hover:underline">
            <ArrowLeft className="size-4" aria-hidden />
            {ARTICLE_PAGE.back}
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge tone="pink">{article.tag}</Badge>
            <span className="font-mono text-[13.5px] text-muted">
              {formatDate(article.date)}, {ARTICLES_PAGE.readTime(article.minutes)}
            </span>
          </div>
          <h1 id="article-title" className="mt-4 font-display text-[44px] leading-[1.02] font-extrabold text-balance text-yellow sm:text-[60px]">
            {article.title}
          </h1>
          <p className="mt-4 font-hand text-[25px] leading-snug text-cyan">{article.excerpt}</p>
          <div className="mt-6 flex items-center gap-3">
            <TornPortrait alt="" rings={false} className="w-14" />
            <span className="font-display text-[17px] font-extrabold text-paper">{SITE.teacher}</span>
          </div>
          </div>
        </Container>
        <Container className="mt-10">
          <div className="mx-auto max-w-[1040px] -rotate-1 overflow-hidden rounded-[var(--radius-panel)] border-2 border-yellow shadow-[10px_10px_0_var(--color-pink)]">
            <img src={IMAGES[article.cover]} alt="" width={1280} height={853} className="aspect-[16/8] w-full object-cover" />
          </div>
        </Container>
        <Container narrow className="mt-14">
          <div className="relative mx-auto max-w-[680px]">
            {article.blocks.map((b, i) => (
              <BlockView key={i} block={b} side={i % 2 ? 'left' : 'right'} />
            ))}
          </div>
          <div className="mx-auto mt-10 flex max-w-[680px] flex-wrap items-center gap-4 border-t border-line pt-8">
            <Button variant={isLiked ? 'cyan' : 'outline'} aria-pressed={isLiked} onClick={() => toggleLiked(article.slug)} icon={<Heart className={cx('size-5', isLiked && 'fill-night')} aria-hidden />}>
              {isLiked ? ARTICLE_PAGE.liked : ARTICLE_PAGE.like}
            </Button>
            <Button variant="ghost" onClick={copy} icon={<Link2 className="size-5" aria-hidden />}>
              {ARTICLE_PAGE.share}
            </Button>
          </div>
          <section aria-labelledby="inline-nl" className="mx-auto mt-14 max-w-[680px] rounded-[var(--radius-card)] border-2 border-cyan bg-night-2 p-6 sm:p-8">
            <h2 id="inline-nl" className="font-display text-[26px] leading-tight font-extrabold text-yellow">
              {NEWSLETTER.inlineTitle}
            </h2>
            <NewsletterForm className="mt-5" />
          </section>
        </Container>
      </article>
      <section aria-labelledby="related" className="pt-24">
        <Container>
          <h2 id="related" className="font-display text-[36px] font-extrabold text-yellow sm:text-[44px]">
            {ARTICLE_PAGE.related}
          </h2>
          <div className="mt-10 grid gap-12 sm:grid-cols-2 lg:max-w-[900px]">
            {related.map((a, i) => (
              <ArticleCard key={a.slug} article={a} tilt={i ? 1 : -1} />
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

/* One body block. A margin note sits beside it on wide screens, under it on phones. */
function BlockView({ block, side }: { block: Block; side: 'left' | 'right' }) {
  const note = 'note' in block ? block.note : undefined
  const content =
    block.type === 'p' ? (
      <p>{block.text}</p>
    ) : block.type === 'h2' ? (
      <h2>{block.text}</h2>
    ) : block.type === 'quote' ? (
      <blockquote>{block.text}</blockquote>
    ) : (
      <ul>
        {block.items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    )
  return (
    <Fragment>
      <div className="prose-wild relative">
        {content}
        {note && (
          <aside className={cx('mb-6 xl:absolute xl:top-1 xl:mb-0 xl:w-[220px]', side === 'right' ? 'xl:left-[calc(100%+40px)]' : 'xl:right-[calc(100%+40px)]')}>
            <Annotation tone="pink" className={cx('text-[19px]', side === 'right' ? 'rotate-[3deg]' : '-rotate-[3deg] xl:justify-end')}>
              {note}
            </Annotation>
          </aside>
        )}
      </div>
    </Fragment>
  )
}
