import type { MaybeRefOrGetter } from 'vue'

export function usePageSeo(input: {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  image?: MaybeRefOrGetter<string | undefined>
  type?: MaybeRefOrGetter<'website' | 'article'>
}) {
  const requestUrl = useRequestURL()
  const title = computed(() => toValue(input.title))
  const description = computed(() => toValue(input.description))
  const image = computed(() => toValue(input.image) || '/images/home/hero-main.jpg')
  const type = computed(() => toValue(input.type) || 'website')
  const url = computed(() => requestUrl.href)

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogType: type,
    ogUrl: url,
    ogLocale: 'tr_TR',
    ogSiteName: 'Decathlon Türkiye',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  })
}
