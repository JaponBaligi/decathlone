<script setup lang="ts">
import type { HomeResponse } from '~/types'

const { api } = useApi()
const { data, error } = await useAsyncData('home', () => api<HomeResponse>('/catalog/home'))

usePageSeo({
  title: 'Spor malzemeleri ve ekipmanları',
  description: 'Decathlon Türkiye eğitim klonu. Spor giyim, ayakkabı ve ekipman ürünlerini keşfedin.',
})
</script>

<template>
  <HomeView :home="data" :error-message="error?.message || ''" />
</template>
