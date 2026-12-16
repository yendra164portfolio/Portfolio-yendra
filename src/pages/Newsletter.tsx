import { Sparkle } from 'lucide-react'

import { Annotation } from '../components/Annotation'
import { formatDate } from '../components/ArticleCard'
import { Container } from '../components/Container'
import { NewsletterForm } from '../components/NewsletterForm'
import { SectionHeading } from '../components/SectionHeading'
import { NEWSLETTER } from '../content'
import { IMAGES } from '../lib/images'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Newsletter() {
  useDocumentTitle(NEWSLETTER.kicker)
  return (
    <Container className="pt-14 lg:pt-20">
      <div className="grid gap-16 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-20">
        <div>
          <SectionHeading as="h1" size="lg" kicker={NEWSLETTER.kicker} title={NEWSLETTER.title} body={NEWSLETTER.body} />
          <section aria-labelledby="perks" className="mt-12">
            <h2 id="perks" className="font-display text-[24px] font-extrabold text-paper">
              {NEWSLETTER.perksTitle}
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {NEWSLETTER.perks.map((p) => (
                <li key={p} className="flex items-center gap-3 font-hand text-[24px] text-cyan">
                  <Sparkle className="size-5 shrink-0 fill-pink text-pink" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="past" className="mt-12">
            <h2 id="past" className="font-display text-[24px] font-extrabold text-paper">
              {NEWSLETTER.pastTitle}
            </h2>
            <ol className="mt-4 flex flex-col divide-y divide-line border-y border-line">
              {NEWSLETTER.past.map((p) => (
                <li key={p.no} className="flex items-baseline gap-4 py-4">
                  <span className="w-12 shrink-0 font-mono text-[14px] font-bold text-pink-ink">#{p.no}</span>
                  <span className="flex-1 font-display text-[19px] font-extrabold text-paper">{p.title}</span>
                  <span className="hidden font-mono text-[13px] text-muted sm:block">{formatDate(p.date)}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <div className="relative lg:pt-6">
          <img src={IMAGES.flamingo} alt="" width={600} height={1100} className="pointer-events-none absolute -top-20 -right-6 hidden h-[200px] w-auto rotate-6 animate-wobble lg:block" />
          <div className="relative rounded-[var(--radius-panel)] border-2 border-yellow bg-night-2 p-6 shadow-[10px_10px_0_var(--color-pink)] sm:p-9">
            <NewsletterForm variant="full" />
          </div>
          <Annotation className="mt-8 ml-4 rotate-[-3deg]" tone="yellow" arrow="before" bend={-1} arrowClass="-mt-8 -rotate-[70deg]">
            {NEWSLETTER.aside}
          </Annotation>
        </div>
      </div>
    </Container>
  )
}
