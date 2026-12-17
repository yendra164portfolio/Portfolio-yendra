import { Annotation } from '../components/Annotation'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { TornPortrait } from '../components/TornPortrait'
import { ABOUT, HERO, SITE, SOCIAL_LINKS } from '../content'
import { IMAGES } from '../lib/images'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function About() {
  useDocumentTitle(ABOUT.kicker)
  return (
    <>
      <section aria-labelledby="about-title" className="pt-14 lg:pt-20">
        <Container className="grid items-center gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative mx-auto w-[280px] sm:w-[360px] lg:w-full lg:max-w-[400px]">
            <TornPortrait alt={`${SITE.teacher}, tersenyum dalam foto potret`} />
            <Annotation className="absolute -bottom-12 left-[30%] rotate-[-4deg]" arrow="before" arrowClass="-mt-10 rotate-[30deg]">
              {HERO.notes.shirt}
            </Annotation>
          </div>
          <div className="pt-8 lg:pt-0">
            <SectionHeading as="h1" size="lg" kicker={ABOUT.kicker} title={<span id="about-title">{ABOUT.title}</span>} />
            <p className="mt-6 max-w-[620px] font-hand text-[25px] leading-snug text-cyan">{ABOUT.intro}</p>
          </div>
        </Container>
      </section>

      <section className="pt-28" aria-label={ABOUT.kicker}>
        <Container narrow>
          <div className="prose-wild">
            {ABOUT.story.map((p, i) => (
              <p key={p} className={i === 0 ? 'font-display text-[24px] leading-[1.45] font-extrabold text-paper' : undefined}>
                {p}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="timeline" className="pt-20">
        <Container narrow>
          <SectionHeading title={<span id="timeline">{ABOUT.timelineTitle}</span>} />
          <ol className="relative mt-10 flex flex-col gap-6 border-l-4 border-dashed border-cyan/60 pl-8">
            {ABOUT.timeline.map((t, i) => (
              <li key={t.year} className="relative">
                <span className="round absolute top-1.5 -left-[46px] size-6 rounded-full border-4 border-night bg-yellow" aria-hidden />
                <Reveal delay={i * 0.05}>
                  <p className="font-mono text-[15px] font-bold text-pink-ink">{t.year}</p>
                  <p className="mt-1 font-display text-[22px] leading-snug font-extrabold text-paper">{t.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="facts" className="pt-24">
        <Container>
          <SectionHeading title={<span id="facts">{ABOUT.factsTitle}</span>} />
          <ul className="mt-12 grid gap-10 sm:grid-cols-3">
            {ABOUT.facts.map((f, i) => (
              <li key={f.title}>
                <Card tone={(['cyan', 'yellow', 'night'] as const)[i]} tilt={[-2, 1.5, -1][i]}>
                  <p className="font-display text-[64px] leading-none font-extrabold">{f.value}</p>
                  <p className="mt-2 font-mono text-[15px] font-bold">{f.title}</p>
                  <p className="mt-3 font-hand text-[20px]">({f.note})</p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="hello" className="pt-28">
        <Container>
          <div className="relative overflow-hidden rounded-[var(--radius-panel)] border-2 border-yellow bg-night-2 p-8 sm:p-12">
            <img src={IMAGES.palms} alt="" width={700} height={1300} loading="lazy" className="pointer-events-none absolute -right-10 -bottom-24 hidden h-[420px] w-auto animate-sway md:block" />
            <h2 id="hello" className="font-display text-[40px] font-extrabold text-yellow sm:text-[52px]">
              {ABOUT.cta}
            </h2>
            <p className="mt-3 max-w-[520px] font-hand text-[23px] leading-snug text-cyan">{ABOUT.ctaBody}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                href={SOCIAL_LINKS.find((social) => social.platform === 'instagram')?.url ?? 'https://www.instagram.com/'}
                icon={
                  <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                }
              >
                Instagram · @uyenxzrr
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
