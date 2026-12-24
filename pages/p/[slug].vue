<script setup lang="ts">
import type { ProductDetail } from '~/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { api } = useApi()
const { data, error } = await useAsyncData(() => `pdp-${slug.value}`, () =>
  api<ProductDetail>(`/catalog/products/${slug.value}`),
)
if (error.value || !data.value) setResponseStatus(404)

usePageSeo({
  title: () => data.value?.name || 'Ürün',
  description: () => data.value?.description || 'Ürün detayı, fiyat ve stok bilgisi.',
  image: () => data.value?.imageUrl,
  type: 'website',
})
</script>

<template>
  <ProductDetailView :slug="slug" :initial="data || undefined" />
</template>
