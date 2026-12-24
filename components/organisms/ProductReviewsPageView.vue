<script setup lang="ts">
import type { ProductDetail } from '~/types'

const props = defineProps<{
  slug: string
  initial?: ProductDetail | null
}>()

const product = ref<ProductDetail | null>(props.initial || null)
const loading = ref(!props.initial)
const loadError = ref('')

async function load() {
  loading.value = true
  loadError.value = ''
  try {
    const { api } = useApi()
    product.value = await api<ProductDetail>(`/catalog/products/${props.slug}`)
  } catch (e) {
    product.value = null
    loadError.value = e instanceof Error ? e.message : 'Ürün yüklenemedi.'
  } finally {
    loading.value = false
  }
}

watch(
  () => props.slug,
  () => {
    if (props.initial && props.initial.slug === props.slug) {
      product.value = props.initial
      loading.value = false
      return
    }
    load()
  },
  { immediate: true },
)
</script>

<template>
  <div class="container page">
    <PageState :loading="loading" :error="loadError" :empty="!loading && !loadError && !product" empty-title="Ürün bulunamadı">
      <template v-if="product">
        <p class="back">
          <NuxtLink :to="`/p/${product.slug}`">← Ürüne dön</NuxtLink>
        </p>
        <h1>{{ product.name }} değerlendirmeleri</h1>
        <RatingStars :rating="product.rating" :count="product.reviewCount" />
        <ProductReviews :product-id="product.id" :product-slug="product.slug" />
      </template>
    </PageState>
  </div>
</template>

<style scoped>
.page {
  padding-block: var(--space-5) 64px;
}
.back {
  margin-bottom: 12px;
}
</style>
