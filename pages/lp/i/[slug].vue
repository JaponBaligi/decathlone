<script setup lang="ts">
import type { CmsPage } from '~/types'
import { resolveLiveCmsSlug } from '~/data/liveCmsMap'

const route = useRoute()
const liveSlug = computed(() => String(route.params.slug || ''))
const cmsSlug = computed(() => resolveLiveCmsSlug(liveSlug.value))
const { api } = useApi()
const { data, error } = await useAsyncData(() => `lp-i-${cmsSlug.value}`, () =>
  api<CmsPage>(`/cms/${cmsSlug.value}`),
)
if (error.value || !data.value) setResponseStatus(404)

usePageSeo({
  title: () => data.value?.title || liveSlug.value,
  description: () => data.value?.body || 'Decathlon bilgilendirme sayfası.',
})
</script>

<template>
  <CmsView :slug="cmsSlug" :initial="data" />
</template>
