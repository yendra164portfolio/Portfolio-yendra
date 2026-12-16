export type ApiResult<T> = { ok: true; data: T } | { ok: false; status: number; errors: Record<string, string>; message?: string }

/** POSTs JSON to the Worker; network failures come back as status 0. */
export async function postJSON<T>(path: string, body: unknown): Promise<ApiResult<T>> {
  try {
    const res = await fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    const data = (await res.json().catch(() => ({}))) as T & { errors?: Record<string, string>; error?: string }
    if (!res.ok) return { ok: false, status: res.status, errors: data.errors ?? {}, message: data.error }
    return { ok: true, data }
  } catch {
    return { ok: false, status: 0, errors: {} }
  }
}
