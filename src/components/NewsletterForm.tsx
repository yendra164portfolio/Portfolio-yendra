import { Mail, PartyPopper } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { NEWSLETTER, type Topic } from '../content'
import { postJSON } from '../lib/api'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { EMAIL_RE } from '../shared/validation'
import { Button } from './Button'
import { Checkbox, TextField } from './Field'

/*
  Newsletter signup. `full` adds a name and topic picks; `inline` is just the
  email. Posts to /api/subscribe and remembers the address on this device.
*/
export function NewsletterForm({ variant = 'inline', className }: { variant?: 'inline' | 'full'; className?: string }) {
  const { subscribed, subscribe } = useStore()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [topics, setTopics] = useState<Topic[]>(['tricks', 'teardowns'])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')

  async function submit(e: FormEvent) {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!EMAIL_RE.test(email.trim())) next.email = NEWSLETTER.errorEmail
    if (variant === 'full' && topics.length === 0) next.topics = NEWSLETTER.errorTopics
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById(next.email ? `${variant}-nl-email` : `${variant}-nl-topics`)?.focus()
      return
    }
    setStatus('loading')
    const res = await postJSON<{ email: string }>('/api/subscribe', variant === 'full' ? { email, name: name || undefined, topics } : { email })
    if (!res.ok) {
      setStatus('error')
      if (res.errors.email) setErrors({ email: res.errors.email })
      return
    }
    setStatus('idle')
    subscribe(res.data.email)
  }

  if (subscribed) {
    return (
      <div role="status" className={cx('flex flex-col items-start gap-3 rounded-[var(--radius-card)] border-2 border-yellow bg-night-2 p-6', className)}>
        <PartyPopper className="size-8 text-yellow" aria-hidden />
        <p className="font-display text-[26px] leading-tight font-extrabold text-yellow">{NEWSLETTER.successTitle}</p>
        <p className="font-hand text-[21px] text-cyan">{NEWSLETTER.successBody(subscribed)}</p>
        <Button variant="ghost" size="sm" onClick={() => { subscribe(null); setEmail('') }}>
          {NEWSLETTER.successAgain}
        </Button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={submit} className={cx('flex flex-col gap-5', className)}>
      {variant === 'full' && <TextField label={NEWSLETTER.nameLabel} hint={NEWSLETTER.nameHint} value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" maxLength={80} />}
      <div className={cx('flex flex-col gap-3', variant === 'inline' && 'sm:flex-row sm:items-start')}>
        <TextField
          id={`${variant}-nl-email`}
          className="flex-1"
          label={NEWSLETTER.emailLabel}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={NEWSLETTER.emailPlaceholder}
          icon={<Mail className="size-5" aria-hidden />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        {variant === 'inline' && (
          <Button type="submit" size="md" loading={status === 'loading'} className="sm:mt-[30px]">
            {NEWSLETTER.inlineSubmit}
          </Button>
        )}
      </div>
      {variant === 'full' && (
        <fieldset id={`${variant}-nl-topics`} tabIndex={-1} aria-describedby={errors.topics ? 'nl-topics-err' : undefined} className="flex flex-col gap-1 rounded-[14px] focus:outline-none">
          <legend className="mb-2 font-mono text-[14px] font-bold text-yellow">{NEWSLETTER.topicsLabel}</legend>
          {NEWSLETTER.topics.map((t) => (
            <Checkbox key={t.id} label={t.label} hint={t.hint} checked={topics.includes(t.id)} onChange={() => setTopics((p) => (p.includes(t.id) ? p.filter((x) => x !== t.id) : [...p, t.id]))} />
          ))}
          {errors.topics && (
            <p id="nl-topics-err" className="mt-1 text-[14.5px] font-semibold text-danger">
              {errors.topics}
            </p>
          )}
        </fieldset>
      )}
      {status === 'error' && !errors.email && (
        <p role="alert" className="text-[15px] font-semibold text-danger">
          {NEWSLETTER.errorGeneric}
        </p>
      )}
      {variant === 'full' && (
        <Button type="submit" size="lg" loading={status === 'loading'} className="self-start">
          {NEWSLETTER.submit}
        </Button>
      )}
      <p className="font-hand text-[18px] text-muted">{NEWSLETTER.privacy}</p>
    </form>
  )
}
