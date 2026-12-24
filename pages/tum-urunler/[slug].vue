<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { api } = useApi()
await useAsyncData(() => `plp-collection-${slug.value}`, () =>
  api(`/catalog/products?collection=${slug.value}&page=1&pageSize=24`),
)

usePageSeo({
  title: () => `${slug.value} ürünleri`,
  description: () => `${slug.value} koleksiyonundaki spor ürünleri.`,
})
</script>

<template>
  <ProductListView mode="collection" :slug="slug" />
</template>
