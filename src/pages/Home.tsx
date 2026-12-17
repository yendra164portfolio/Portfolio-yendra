import { ArrowRight, Play } from 'lucide-react'
import { motion } from 'motion/react'

import { Annotation } from '../components/Annotation'
import { ArticleCard } from '../components/ArticleCard'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Container } from '../components/Container'
import { Jungle } from '../components/Jungle'
import { LessonRow } from '../components/LessonRow'
import { Marquee } from '../components/Marquee'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { TornPortrait } from '../components/TornPortrait'
import { ABOUT, ALL_LESSONS, ARTICLES, HERO, HOME, SITE, SOCIAL_LINKS, STRIP } from '../content'
import { IMAGES } from '../lib/images'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <div className="relative z-10 -mt-3 overflow-x-clip">
        <Marquee items={STRIP} />
      </div>
      <CoursePitch />
      <LatestArticles />
      <Quotes />
      <NewsletterBand />
    </>
  )
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <Container className="relative z-10 grid min-h-[max(720px,calc(100svh-150px))] items-start pt-14 pb-[290px] sm:pb-[360px] lg:min-h-[max(740px,calc(100svh-150px))] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:pt-20 lg:pb-[170px]">
        <div className="relative mx-auto w-[260px] sm:w-[330px] lg:mx-0 lg:ml-[6%] lg:w-[min(100%,400px)] xl:ml-[14%]">
          <TornPortrait alt={`${SITE.teacher}, tersenyum dalam foto potret`} />
          <Annotation className="absolute top-[-8%] left-[-46%] hidden -rotate-6 lg:flex" arrow="after" arrowClass="mt-6 rotate-[14deg]">
            {HERO.notes.me}
          </Annotation>
          <Annotation className="absolute top-[14%] left-[-46%] hidden rotate-[-4deg] text-[16px] lg:flex" arrow="before" arrowClass="-mt-10 rotate-[30deg]">
            {HERO.notes.shirt}
          </Annotation>
        </div>
        <div className="mt-10 text-center lg:mt-0 lg:text-left">
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 24, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[44px] leading-[0.98] font-extrabold tracking-[-0.012em] text-yellow sm:text-[56px] lg:text-[56px] xl:text-[64px]"
          >
            {HERO.title[0]}
            <br />
            {HERO.title[1]}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-7 max-w-[480px] font-hand text-[24px] leading-[1.6] text-cyan sm:text-[27px] lg:mx-0"
          >
            {HERO.body}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
            <Button to="/course" iconRight={<ArrowRight className="size-5" aria-hidden />}>
              {HERO.ctaPrimary}
            </Button>
            <Button to={`/course/lessons/${ALL_LESSONS[0].slug}`} variant="outline" icon={<Play className="size-4.5" aria-hidden />}>
              {HERO.ctaSecondary}
            </Button>
          </motion.div>
        </div>
      </Container>
      <Jungle />
    </section>
  )
}

function CoursePitch() {
  const { enrolment } = useStore()
  const free = ALL_LESSONS.filter((l) => l.free).slice(0, 3)
  return (
    <section aria-labelledby="course-pitch" className="pt-28 pb-10">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        <Reveal className="relative">
          <div className="-rotate-2 overflow-hidden rounded-[var(--radius-panel)] border-2 border-yellow shadow-[10px_10px_0_var(--color-pink)]">
            <img src={IMAGES.coverCourse} alt="" width={1672} height={941} loading="lazy" className="aspect-[1672/941] w-full object-contain" />
          </div>
          <ul className="relative mt-5 flex flex-wrap gap-3 sm:absolute sm:-bottom-10 sm:left-8 sm:mt-0">
            {HOME.stats.map((s, i) => (
              <li key={s.label} className="rounded-[16px] border-2 border-night bg-cyan px-4 py-2 text-night shadow-[4px_4px_0_var(--color-night-deep)]" style={{ rotate: `${[-3, 2, -1][i]}deg` }}>
                <span className="block font-display text-[26px] leading-none font-extrabold">{s.value}</span>
                <span className="font-mono text-[12.5px] font-bold">{s.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="pt-12 lg:pt-0">
          <SectionHeading kicker={HOME.courseKicker} title={<span id="course-pitch">{HOME.courseTitle}</span>} body={HOME.courseBody} />
          <ul className="mt-7 flex flex-col gap-1 rounded-[var(--radius-card)] border-2 border-line bg-night-2/70 p-2">
            {free.map((l) => (
              <li key={l.slug}>
                <LessonRow lesson={l} index={ALL_LESSONS.indexOf(l) + 1} locked={false} done={false} skillMode />
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Button to="/course" iconRight={<ArrowRight className="size-5" aria-hidden />}>
              {HOME.courseCta}
            </Button>
            {!enrolment && <Annotation tone="pink" className="rotate-[-3deg]">{HOME.freeNote}</Annotation>}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function LatestArticles() {
  return (
    <section aria-labelledby="latest" className="pt-28">
      <Container>
        <SectionHeading kicker={HOME.articlesKicker} title={<span id="latest">{HOME.articlesTitle}</span>} action={<Button to="/articles" variant="outline" iconRight={<ArrowRight className="size-5" aria-hidden />}>{HOME.articlesCta}</Button>} />
        <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {ARTICLES.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.08} className="h-full">
              <ArticleCard article={a} tilt={[-1.5, 1, -0.5][i]} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Quotes() {
  return (
    <section aria-labelledby="quotes" className="pt-28">
      <Container>
        <h2 id="quotes" className="text-center font-display text-[36px] font-extrabold text-yellow sm:text-[46px]">
          {HOME.quotesTitle}
        </h2>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {HOME.quotes.map((q, i) => (
            <li key={q.name}>
              <Reveal delay={i * 0.08}>
                <Card tone={(['yellow', 'night', 'cyan'] as const)[i]} tilt={[-2, 1.5, -1][i]}>
                  <blockquote>
                    <p className="font-hand text-[25px] leading-snug">“{q.quote}”</p>
                    <footer className="mt-5">
                      <span className="block font-display text-[18px] font-extrabold">{q.name}</span>
                      <span className="font-mono text-[13px] font-bold opacity-80">{q.role}</span>
                    </footer>
                  </blockquote>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function NewsletterBand() {
  return (
    <section aria-labelledby="nl-band" className="pt-28">
      <Container>
        <div className="relative overflow-hidden rounded-[var(--radius-panel)] border-2 border-yellow bg-night-2 p-8 sm:p-12">
          <img src={IMAGES.palms} alt="" width={700} height={1300} loading="lazy" className="pointer-events-none absolute -right-10 -bottom-24 hidden h-[420px] w-auto animate-sway md:block" />
          <h2 id="nl-band" className="font-display text-[40px] font-extrabold text-yellow sm:text-[52px]">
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
  )
}
