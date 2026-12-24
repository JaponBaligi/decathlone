<script setup lang="ts">
const { api } = useApi()
await useAsyncData('plp-all', () => api('/catalog/products?page=1&pageSize=24&sort=popular'))

usePageSeo({
  title: 'Tüm ürünler',
  description: 'Decathlon Türkiye eğitim klonu ürün listesi. Filtreleyin, sıralayın ve karşılaştırın.',
})
</script>

<template>
  <ProductListView mode="all" />
</template>
