<script setup lang="ts">
import type { CmsPage } from '~/types'

const { api } = useApi()
const { data } = await useAsyncData('cms-uyelik', () => api<CmsPage>('/cms/uyelik-sozlesmesi'))

usePageSeo({
  title: 'Kullanım koşulları',
  description: 'Üyelik ve kullanım koşulları.',
})
</script>

<template>
  <CmsView slug="uyelik-sozlesmesi" :initial="data" />
</template>
