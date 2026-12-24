<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { api } = useApi()
await useAsyncData(() => `plp-deals-${slug.value}`, () =>
  api('/catalog/products?deal=1&page=1&pageSize=40'),
)

usePageSeo({
  title: () => `${slug.value} fırsatları`,
  description: () => `${slug.value} kampanyasındaki indirimli ürünler.`,
})
</script>

<template>
  <ProductListView mode="deals" :slug="slug" />
</template>
