<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { api } = useApi()
await useAsyncData(() => `plp-sport-${slug.value}`, () =>
  api(`/catalog/products?sport=${slug.value}&page=1&pageSize=24`),
)

usePageSeo({
  title: () => `${slug.value} spor ürünleri`,
  description: () => `${slug.value} sporuna ait ürün listesi.`,
})
</script>

<template>
  <ProductListView mode="sport" :slug="slug" />
</template>
