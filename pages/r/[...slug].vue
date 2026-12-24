<script setup lang="ts">
import type { ProductDetail } from '~/types'

const route = useRoute()
const segments = computed(() => {
  const raw = route.params.slug
  return Array.isArray(raw) ? raw : [String(raw || '')]
})
const productSlug = computed(() => segments.value.find(Boolean) || '')
const { api } = useApi()
const { data, error } = await useAsyncData(() => `reviews-${productSlug.value}`, () =>
  api<ProductDetail>(`/catalog/products/${productSlug.value}`),
)
if (error.value || !data.value) setResponseStatus(404)

usePageSeo({
  title: () => (data.value ? `${data.value.name} değerlendirmeleri` : 'Değerlendirmeler'),
  description: () => data.value?.description || 'Ürün kullanıcı değerlendirmeleri.',
  image: () => data.value?.imageUrl,
  type: 'website',
})
</script>

<template>
  <ProductReviewsPageView :slug="productSlug" :initial="data" />
</template>
