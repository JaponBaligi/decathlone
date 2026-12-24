export function firebaseEnabled(): boolean {
  const config = useRuntimeConfig()
  return Boolean(config.public.firebaseApiKey && config.public.firebaseProjectId)
}
