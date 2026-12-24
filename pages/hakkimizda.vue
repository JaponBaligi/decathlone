<script setup lang="ts">
import type { CmsPage } from '~/types'

const { api } = useApi()
const { data } = await useAsyncData('cms-biz-kimiz', () => api<CmsPage>('/cms/biz-kimiz'))

usePageSeo({
  title: 'Hakkımızda',
  description: 'Decathlon hakkında bilgilendirme sayfası.',
})
</script>

<template>
  <CmsView slug="biz-kimiz" :initial="data" />
</template>
