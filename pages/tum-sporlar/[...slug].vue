<script setup lang="ts">
const route = useRoute()
const segments = computed(() => {
  const raw = route.params.slug
  return Array.isArray(raw) ? raw : [String(raw || '')]
})
const sportSlug = computed(() => segments.value.filter(Boolean).at(-1) || '')
const { api } = useApi()
await useAsyncData(() => `nested-sport-${sportSlug.value}`, () =>
  api(`/catalog/products?sport=${sportSlug.value}&page=1&pageSize=24`),
)

usePageSeo({
  title: () => `${sportSlug.value} sporları`,
  description: () => `${sportSlug.value} için iç içe spor ürün listesi.`,
})
</script>

<template>
  <ProductListView mode="sport" :slug="sportSlug" />
</template>
