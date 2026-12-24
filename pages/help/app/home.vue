<script setup lang="ts">
import type { CmsIndex } from '~/types'

const { api } = useApi()
const { data, error } = await useAsyncData('cms-index', () => api<CmsIndex>('/cms'))

usePageSeo({
  title: 'Yardım',
  description: 'Decathlon yardım merkezi: sipariş, iade, teslimat ve hesap konuları.',
})
</script>

<template>
  <HelpView :index="data" :error-message="error?.message || ''" />
</template>
