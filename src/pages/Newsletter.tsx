import { useState, type FormEvent } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { TextField } from '../components/Field'
import { SectionHeading } from '../components/SectionHeading'
import { SOCIAL_LINKS, SITE, type SocialPlatform } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const SocialIcon = ({ platform, className = 'size-7' }: { platform: SocialPlatform; className?: string }) => {
  if (platform === 'instagram') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (platform === 'github') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.12.68-3.78-1.33-3.78-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.49-.28-5.11-1.25-5.11-5.54 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.15A10.7 10.7 0 0 1 12 6.2c.96 0 1.92.13 2.82.38 2.13-1.45 3.07-1.15 3.07-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.3-2.62 5.25-5.12 5.53.4.35.76 1.04.76 2.1v3.07c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
      </svg>
    )
  }
  if (platform === 'linkedin') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M5.2 8.1H1.7v12h3.5v-12ZM3.45 2.7a2.03 2.03 0 1 0 0 4.06 2.03 2.03 0 0 0 0-4.06ZM22.3 13.36c0-3.61-1.93-5.29-4.5-5.29-2.07 0-3 1.14-3.52 1.94V8.1H10.8v12h3.48v-5.94c0-1.57.3-3.08 2.24-3.08 1.91 0 1.94 1.79 1.94 3.18v5.84h3.48l.36-6.74Z" />
      </svg>
    )
  }
  if (platform === 'youtube') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5a3 3 0 0 0-2.1 2.1A31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    )
  }
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 3.1c.3 2.2 1.5 3.9 3.5 4.7.7.3 1.4.4 2.1.4v3.1c-1.5 0-3-.4-4.3-1.1v6.1c0 3.1-2.5 5.6-5.6 5.6-1.2 0-2.3-.4-3.2-1-1.5-1-2.4-2.7-2.4-4.6 0-3.1 2.5-5.6 5.6-5.6.3 0 .7 0 1 .1v3.2c-.3-.1-.7-.2-1-.2-1.4 0-2.5 1.1-2.5 2.5 0 1.1.7 2 1.7 2.3.3.1.6.2.9.2 1.4 0 2.5-1.1 2.5-2.5V3.1h1.7Z" />
    </svg>
  )
}

export function Newsletter() {
  useDocumentTitle('Kontak')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function sendEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Nama, email, dan pesan wajib diisi.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError('Masukkan alamat email yang valid.')
      return
    }

    setError('')
    const subject = encodeURIComponent(`Pesan dari ${name.trim()} melalui portfolio`)
    const body = encodeURIComponent(`Nama: ${name.trim()}\nEmail: ${email.trim()}\n\nPesan:\n${message.trim()}`)
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="pt-14 pb-24 lg:pt-20" aria-labelledby="contact-title">
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,1.12fr)_minmax(400px,0.88fr)] lg:gap-12">
          <div>
            <SectionHeading
              as="h1"
              size="lg"
              kicker="Hubungi saya"
              title={<span id="contact-title">Kontak & media sosial</span>}
              body="Temukan saya di berbagai platform berikut. Pilih ikon untuk membuka profil dan terhubung."
            />

            <section aria-labelledby="social-title" className="mt-12">
              <h2 id="social-title" className="font-display text-[32px] font-extrabold text-yellow sm:text-[40px]">
                Media sosial
              </h2>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      className="flex items-center gap-5 rounded-[24px] border-2 border-line-strong bg-night-2 p-5 text-paper shadow-[6px_6px_0_var(--color-pink)] transition-transform duration-150 hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-cyan"
                      aria-label={`${social.name}: ${social.handle}`}
                    >
                      <span className="flex size-14 shrink-0 items-center justify-center rounded-[16px] bg-yellow text-night">
                        <SocialIcon platform={social.platform} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-[22px] font-extrabold text-cyan">{social.name}</span>
                        <span className="mt-1 block truncate font-mono text-[15px] font-bold text-paper">{social.handle}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section aria-labelledby="message-title">
            <div className="mt-8 rounded-[30px] border-2 border-yellow bg-night-2 p-6 shadow-[8px_8px_0_var(--color-pink)] sm:p-9">
              <p className="mb-6 text-[16px] leading-relaxed text-muted">
                Pesan akan dibuka melalui aplikasi emailmu dan dikirim ke <a className="font-bold text-cyan underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
              </p>
              <form onSubmit={sendEmail} noValidate className="grid gap-5">
                <TextField label="Nama" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
                <TextField label="Email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="font-mono text-[14px] font-bold text-yellow">Pesan</label>
                  <textarea
                    id="contact-message"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    rows={6}
                    className="w-full resize-y rounded-[14px] border-2 border-line bg-night-deep px-4 py-3 text-[17px] text-paper placeholder:text-faint focus:border-cyan focus:shadow-[4px_4px_0_var(--color-cyan)] focus:outline-none"
                    placeholder="Tulis pesanmu di sini..."
                  />
                </div>
                {error && <p role="alert" className="text-[15px] font-semibold text-danger">{error}</p>}
                <Button type="submit" size="lg" className="self-start">
                  Kirim pesan
                </Button>
              </form>
            </div>
          </section>
        </div>
      </Container>
    </section>
  )
}
