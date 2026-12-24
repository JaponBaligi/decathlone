export default defineNuxtPlugin(() => {
  useHead({
    htmlAttrs: { lang: 'tr' },
    titleTemplate: (title) => (title ? `${title} | Decathlon` : 'Decathlon Türkiye'),
  })
})
