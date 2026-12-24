export function useApi() {
  const config = useRuntimeConfig()
  const base = String(config.public.apiBase || 'http://localhost:3001')

  async function api<T>(path: string, options: { method?: 'GET' | 'POST'; body?: Record<string, unknown> } = {}): Promise<T> {
    return await $fetch<T>(`${base}/api${path}`, {
      method: options.method || 'GET',
      body: options.body,
    })
  }

  return { api, base }
}
