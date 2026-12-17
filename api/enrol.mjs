import { readBody, ref, validateEnrol } from './_validate.mjs'

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Metode tidak diizinkan' })
  const body = readBody(req)
  if (!body) return res.status(400).json({ error: 'Kirim isi permintaan dalam format JSON.' })
  const errors = validateEnrol(body)
  if (Object.keys(errors).length) return res.status(422).json({ error: 'Periksa kolom yang ditandai.', errors })
  return res.status(201).json({ ok: true, ref: ref('WM'), plan: body.plan })
}
