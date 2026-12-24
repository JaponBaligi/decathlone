export async function api<T = unknown>(path: string, options: RequestInit = {}): Promise<T> {
  const config = useRuntimeConfig()
  const base = String(config.public.apiBase || 'http://localhost:3001')
  const headers = new Headers(options.headers)
  if (!headers.has('Content-Type') && options.body) headers.set('Content-Type', 'application/json')
  const res = await fetch(`${base}/api${path}`, { ...options, headers })
  if (res.status === 204) return null as T
  const data = (await res.json().catch(() => ({}))) as { error?: string }
  if (!res.ok) {
    throw new Error(data.error || 'İstek başarısız')
  }
  return data as T
}
