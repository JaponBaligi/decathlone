<script setup lang="ts">
import type { Store } from '~/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { api } = useApi()
const { data, error } = await useAsyncData(() => `store-${slug.value}`, () => api<Store>(`/stores/${slug.value}`))
if (error.value || !data.value) setResponseStatus(404)

usePageSeo({
  title: () => data.value?.name || 'Mağaza',
  description: () => data.value?.address || 'Decathlon mağaza detayı.',
})
</script>

<template>
  <StoreDetailView :slug="slug" :initial="data" />
</template>
