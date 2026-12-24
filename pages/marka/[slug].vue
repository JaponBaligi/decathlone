<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { api } = useApi()
await useAsyncData(() => `brand-${slug.value}`, () => api(`/catalog/brands/${slug.value}`))

usePageSeo({
  title: () => `${slug.value} markası`,
  description: () => `${slug.value} markasına ait ürünler.`,
})
</script>

<template>
  <ProductListView mode="brand" :slug="slug" />
</template>
