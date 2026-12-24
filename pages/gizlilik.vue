<script setup lang="ts">
import type { CmsPage } from '~/types'

const { api } = useApi()
const { data } = await useAsyncData('cms-gizlilik', () => api<CmsPage>('/cms/gizlilik'))

usePageSeo({
  title: 'Gizlilik politikası',
  description: 'Gizlilik ve güvenlik bilgilendirmesi.',
})
</script>

<template>
  <CmsView slug="gizlilik" :initial="data" />
</template>
