<script setup lang="ts">
const { api } = useApi()
await useAsyncData('plp-deals', () => api('/catalog/products?deal=1&page=1&pageSize=40'))

usePageSeo({
  title: 'Fırsatlar',
  description: 'İndirimli spor ürünleri ve kampanyalı fırsatlar.',
})
</script>

<template>
  <ProductListView mode="deals" />
</template>
