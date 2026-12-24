<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { api } = useApi()
await useAsyncData(() => `plp-equipment-${slug.value}`, () =>
  api(`/catalog/products?collection=${slug.value}&page=1&pageSize=24`),
)

usePageSeo({
  title: () => `${slug.value} ekipmanları`,
  description: () => `${slug.value} ekipman listesi.`,
})
</script>

<template>
  <ProductListView mode="collection" :slug="slug" />
</template>
