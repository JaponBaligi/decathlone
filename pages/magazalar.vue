<script setup lang="ts">
import type { Store } from '~/types'

const { api } = useApi()
const { data, error } = await useAsyncData('stores', () => api<Store[]>('/stores'))

usePageSeo({
  title: 'Mağazalar',
  description: 'Decathlon mağaza listesi, şehir ve hizmet bilgileri.',
})
</script>

<template>
  <PageState v-if="error" :error="error.message" />
  <StoreLocatorView v-else :initial="data || []" />
</template>
