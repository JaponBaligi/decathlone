<script setup lang="ts">
import type { Brand } from '~/types'

const { api } = useApi()
const { data, error } = await useAsyncData('brands', () => api<Brand[]>('/catalog/brands'))

usePageSeo({
  title: 'Markalar',
  description: 'Decathlon ve partner spor markaları.',
})
</script>

<template>
  <PageState v-if="error" :error="error.message" />
  <BrandsView v-else :brands="data || []" />
</template>
