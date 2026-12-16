import { Search } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

import { ArticleCard } from '../components/ArticleCard'
import { Button } from '../components/Button'
import { Chip } from '../components/Chip'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { TextField } from '../components/Field'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ARTICLE_TAGS, ARTICLES, ARTICLES_PAGE, type ArticleTag } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

/* Search and topic live in the URL (?q=&tag=) so a filtered list can be shared. */
export function Articles() {
  useDocumentTitle(ARTICLES_PAGE.title)
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const tagParam = params.get('tag')
  const tag = ARTICLE_TAGS.includes(tagParam as ArticleTag) ? (tagParam as ArticleTag) : null

  const set = (key: 'q' | 'tag', value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return ARTICLES.filter((a) => (!tag || a.tag === tag) && (!needle || `${a.title} ${a.excerpt} ${a.tag}`.toLowerCase().includes(needle)))
  }, [q, tag])

  return (
    <Container className="pt-14 lg:pt-20">
      <SectionHeading as="h1" size="lg" kicker={ARTICLES_PAGE.kicker} title={ARTICLES_PAGE.title} body={ARTICLES_PAGE.body} />
      <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label={ARTICLES_PAGE.topicsLabel} className="flex flex-wrap gap-2.5">
          <Chip selected={!tag} onClick={() => set('tag', null)}>
            {ARTICLES_PAGE.allTags}
          </Chip>
          {ARTICLE_TAGS.map((t) => (
            <Chip key={t} selected={tag === t} onClick={() => set('tag', tag === t ? null : t)}>
              {t}
            </Chip>
          ))}
        </div>
        <TextField
          className="w-full lg:w-[340px]"
          label={ARTICLES_PAGE.searchLabel}
          type="search"
          placeholder={ARTICLES_PAGE.searchPlaceholder}
          icon={<Search className="size-5" aria-hidden />}
          value={q}
          onChange={(e) => set('q', e.target.value)}
        />
      </div>
      <p className="mt-8 font-mono text-[14px] font-bold text-muted" role="status">
        {ARTICLES_PAGE.count(list.length)}
      </p>
      {list.length ? (
        <div className="mt-6 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.06} className="h-full">
              <ArticleCard article={a} headingLevel="h2" tilt={[-1.2, 0.8, -0.4][i % 3]} />
            </Reveal>
          ))}
        </div>
      ) : (
        <EmptyState
          className="mt-6"
          title={ARTICLES_PAGE.emptyTitle}
          body={ARTICLES_PAGE.emptyBody}
          action={
            <Button variant="outline" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
              {ARTICLES_PAGE.clear}
            </Button>
          }
        />
      )}
    </Container>
  )
}
