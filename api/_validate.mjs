// Same rules as src/shared/validation.ts and the Worker.
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const TOPICS = ['tricks', 'teardowns', 'course']
export const PLAN_IDS = ['solo', 'studio']

export function validateSubscribe(input) {
  const errors = {}
  const email = typeof input.email === 'string' ? input.email.trim() : ''
  if (!EMAIL_RE.test(email)) errors.email = 'Masukkan alamat email yang valid, misalnya nama@contoh.com.'
  if (input.name !== undefined && (typeof input.name !== 'string' || input.name.length > 80)) errors.name = 'Nama maksimal 80 karakter.'
  if (input.topics !== undefined) {
    const ok = Array.isArray(input.topics) && input.topics.length > 0 && input.topics.every((t) => TOPICS.includes(t))
    if (!ok) errors.topics = 'Pilih setidaknya satu topik.'
  }
  return errors
}

export function validateEnrol(input) {
  const errors = {}
  const name = typeof input.name === 'string' ? input.name.trim() : ''
  const email = typeof input.email === 'string' ? input.email.trim() : ''
  if (name.length < 2 || name.length > 80) errors.name = 'Masukkan nama dengan panjang 2 hingga 80 karakter.'
  if (!EMAIL_RE.test(email)) errors.email = 'Masukkan alamat email yang valid, misalnya nama@contoh.com.'
  if (!PLAN_IDS.includes(input.plan)) errors.plan = 'Pilih paket.'
  return errors
}

export function readBody(req) {
  const body = req.body
  if (typeof body === 'string') {
    try {
      const parsed = JSON.parse(body)
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : null
    } catch {
      return null
    }
  }
  return body && typeof body === 'object' && !Array.isArray(body) ? body : null
}

export function ref(prefix) {
  return `${prefix}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`
}
