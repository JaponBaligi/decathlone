export default defineNuxtPlugin(async () => {
  const catalog = useCatalogStore()
  try {
    await catalog.loadNav()
  } catch {
    catalog.categories = []
    catalog.sports = []
  }
})
