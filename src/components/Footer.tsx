import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router'

import { FOOTER } from '../content'
import { Container } from './Container'
import { Wave } from './Jungle'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden">
      <Wave className="h-[54px]" color="var(--color-night-2)" />
      <div className="bg-night-2 pt-10 pb-10">
        <Container>
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <Logo />
              <p className="mt-4 max-w-[380px] font-hand text-[20px] leading-snug text-cyan">{FOOTER.blurb}</p>
            </div>
            {FOOTER.groups.map((g) => (
              <nav key={g.title} aria-label={g.title}>
                <h2 className="font-mono text-[14px] font-bold text-yellow italic">{g.title}</h2>
                <ul className="mt-3 flex flex-col">
                  {g.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="inline-flex min-h-10 items-center rounded-[8px] text-[17px] text-paper hover:text-yellow">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="mt-10 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
            <p className="text-[14.5px] text-muted">{FOOTER.legal}</p>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex min-h-10 items-center gap-2 rounded-[10px] px-2 font-mono text-[14px] font-bold text-yellow hover:bg-night-3">
              <ArrowUp className="size-4" aria-hidden />
              {FOOTER.top}
            </button>
          </div>
        </Container>
      </div>
    </footer>
  )
}
