// Shared by the forms and the Worker so both reject the same input.
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const TOPICS = ['tricks', 'teardowns', 'course'] as const
export const PLAN_IDS = ['solo', 'studio'] as const

export type FieldErrors = Record<string, string>

export function validateSubscribe(input: { email?: unknown; name?: unknown; topics?: unknown }): FieldErrors {
  const errors: FieldErrors = {}
  const email = typeof input.email === 'string' ? input.email.trim() : ''
  if (!EMAIL_RE.test(email)) errors.email = 'Masukkan alamat email yang valid, misalnya nama@contoh.com.'
  if (input.name !== undefined && (typeof input.name !== 'string' || input.name.length > 80)) errors.name = 'Nama maksimal 80 karakter.'
  if (input.topics !== undefined) {
    const ok = Array.isArray(input.topics) && input.topics.length > 0 && input.topics.every((t) => (TOPICS as readonly string[]).includes(t as string))
    if (!ok) errors.topics = 'Pilih setidaknya satu topik.'
  }
  return errors
}

export function validateEnrol(input: { name?: unknown; email?: unknown; plan?: unknown }): FieldErrors {
  const errors: FieldErrors = {}
  const name = typeof input.name === 'string' ? input.name.trim() : ''
  const email = typeof input.email === 'string' ? input.email.trim() : ''
  if (name.length < 2 || name.length > 80) errors.name = 'Masukkan nama dengan panjang 2 hingga 80 karakter.'
  if (!EMAIL_RE.test(email)) errors.email = 'Masukkan alamat email yang valid, misalnya nama@contoh.com.'
  if (!(PLAN_IDS as readonly string[]).includes(input.plan as string)) errors.plan = 'Pilih paket.'
  return errors
}

