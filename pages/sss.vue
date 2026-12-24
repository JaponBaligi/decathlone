<script setup lang="ts">
import type { CmsPage } from '~/types'

const { api } = useApi()
const { data } = await useAsyncData('cms-sss', () => api<CmsPage>('/cms/sss'))

usePageSeo({
  title: 'SSS',
  description: 'Sıkça sorulan sorular ve yardım içerikleri.',
})
</script>

<template>
  <CmsView slug="sss" :initial="data" />
</template>
