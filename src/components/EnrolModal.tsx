import { CheckCircle2 } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

import { ALL_LESSONS, ENROL, PLANS, type Plan } from '../content'
import { postJSON } from '../lib/api'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { validateEnrol } from '../shared/validation'
import { Button } from './Button'
import { TextField } from './Field'
import { Modal } from './Modal'

/* Demo checkout: validates, posts to /api/enrol and unlocks every lesson on this device. */
export function EnrolModal({ open, onClose, plan: initialPlan = 'studio' }: { open: boolean; onClose: () => void; plan?: Plan['id'] }) {
  const { enrol } = useStore()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [plan, setPlan] = useState<Plan['id']>(initialPlan)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'done'>('idle')
  const [ref, setRef] = useState('')

  useEffect(() => {
    if (open) {
      setPlan(initialPlan)
      setStatus('idle')
      setErrors({})
    }
  }, [open, initialPlan])

  async function submit(e: FormEvent) {
    e.preventDefault()
    const errs = validateEnrol({ name, email, plan })
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(errs.name ? 'enrol-name' : 'enrol-email')?.focus()
      return
    }
    setStatus('loading')
    const res = await postJSON<{ ref: string }>('/api/enrol', { name, email, plan })
    if (!res.ok) {
      setErrors(res.errors)
      setStatus('error')
      return
    }
    setRef(res.data.ref)
    enrol({ ref: res.data.ref, plan, name: name.trim(), email: email.trim(), at: Date.now() })
    setStatus('done')
  }

  return (
    <Modal open={open} onClose={onClose} title={status === 'done' ? ENROL.successTitle : ENROL.title}>
      {status === 'done' ? (
        <div className="flex flex-col items-start gap-4" role="status">
          <CheckCircle2 className="size-10 text-palm" aria-hidden />
          <p className="font-hand text-[22px] leading-snug text-cyan">{ENROL.successBody(ref)}</p>
          <Button
            data-autofocus
            onClick={() => {
              onClose()
              navigate(`/course/lessons/${ALL_LESSONS[0].slug}`)
            }}
          >
            {ENROL.successCta}
          </Button>
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="flex flex-col gap-5">
          <TextField id="enrol-name" data-autofocus label={ENROL.nameLabel} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
          <TextField id="enrol-email" label={ENROL.emailLabel} type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
          <fieldset>
            <legend className="mb-2 font-mono text-[14px] font-bold text-yellow">{ENROL.planLabel}</legend>
            <div className="grid grid-cols-2 gap-3">
              {PLANS.map((p) => (
                <label key={p.id} className={cx('relative flex cursor-pointer flex-col rounded-[16px] border-2 px-4 py-3 transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-cyan', plan === p.id ? 'border-yellow bg-yellow text-night' : 'border-line-strong hover:border-yellow')}>
                  <input type="radio" name="plan" value={p.id} checked={plan === p.id} onChange={() => setPlan(p.id)} className="sr-only" />
                  <span className="font-display text-[19px] font-extrabold">{p.name}</span>
                  <span className={cx('font-mono text-[14px] font-bold', plan === p.id ? 'text-night' : 'text-muted')}>${p.price}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {status === 'error' && !Object.keys(errors).length && (
            <p role="alert" className="text-[15px] font-semibold text-danger">
              {ENROL.errorGeneric}
            </p>
          )}
          <p className="font-hand text-[17px] text-muted">{ENROL.demoNote}</p>
          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="ghost" onClick={onClose}>
              {ENROL.cancel}
            </Button>
            <Button type="submit" loading={status === 'loading'}>
              {ENROL.submit}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  )
}
