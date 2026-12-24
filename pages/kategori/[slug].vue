<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { api } = useApi()
await useAsyncData(() => `plp-category-${slug.value}`, () =>
  api(`/catalog/products?category=${slug.value}&page=1&pageSize=24`),
)

usePageSeo({
  title: () => `${slug.value} kategorisi`,
  description: () => `${slug.value} kategorisindeki ürünler.`,
})
</script>

<template>
  <ProductListView mode="category" :slug="slug" />
</template>
