<script setup lang="ts">
import type { CmsPage } from '~/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { api } = useApi()
const { data, error } = await useAsyncData(() => `cms-${slug.value}`, () => api<CmsPage>(`/cms/${slug.value}`))
if (error.value || !data.value) setResponseStatus(404)

usePageSeo({
  title: () => data.value?.title || slug.value,
  description: () => data.value?.body || 'Bilgilendirme sayfası.',
})
</script>

<template>
  <CmsView :slug="slug" :initial="data" />
</template>
