<script setup lang="ts">
const route = useRoute()
const q = computed(() => String(route.query.q || ''))
const { api } = useApi()
await useAsyncData(() => `plp-search-${q.value}`, () =>
  api(`/catalog/products?q=${encodeURIComponent(q.value)}&page=1&pageSize=24`),
)

usePageSeo({
  title: () => (q.value ? `“${q.value}” arama sonuçları` : 'Arama'),
  description: () => (q.value ? `${q.value} için arama sonuçları.` : 'Decathlon ürün araması.'),
})
</script>

<template>
  <ProductListView mode="search" :q="q" />
</template>
