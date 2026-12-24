<script setup lang="ts">
import type { CmsPage } from '~/types'

const { api } = useApi()
const { data } = await useAsyncData('cms-iade', () => api<CmsPage>('/cms/iade-politikasi'))

usePageSeo({
  title: 'İade ve değişim',
  description: 'İade ve değişim koşulları.',
})
</script>

<template>
  <CmsView slug="iade-politikasi" :initial="data" />
</template>
