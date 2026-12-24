<script setup lang="ts">
import type { Sport } from '~/types'

const { api } = useApi()
const { data, error } = await useAsyncData('sports', () => api<Sport[]>('/catalog/sports'))

usePageSeo({
  title: 'Tüm sporlar',
  description: 'Decathlon spor kategorileri ve ilgili ürün listeleri.',
})
</script>

<template>
  <PageState v-if="error" :error="error.message" />
  <SportsIndexView v-else :sports="data || []" />
</template>
