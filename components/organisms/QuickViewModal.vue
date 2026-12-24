<script setup lang="ts">
import type { ProductDetail } from '~/types'

const ui = useUiStore()
const product = ref<ProductDetail | null>(null)
const loading = ref(false)
const loadError = ref('')

watch(
  () => ui.quickViewSlug,
  async (slug) => {
    product.value = null
    loadError.value = ''
    if (!slug) return
    loading.value = true
    try {
      const { api } = useApi()
      product.value = await api<ProductDetail>(`/catalog/products/${slug}`)
    } catch (e) {
      loadError.value = e instanceof Error ? e.message : 'Ürün yüklenemedi.'
    } finally {
      loading.value = false
    }
  },
)
</script>

<template>
  <div v-if="ui.quickViewSlug" class="modal" @click.self="ui.quickViewSlug = null">
    <div class="modal__card">
      <button type="button" @click="ui.quickViewSlug = null">Kapat</button>
      <PageState :loading="loading" :error="loadError" :empty="!product" empty-title="Ürün bulunamadı">
        <template v-if="product">
          <img :src="product.imageUrl" :alt="product.name" />
          <h2>{{ product.name }}</h2>
          <PriceTag :price-label="product.priceLabel" :compare-at-label="product.compareAtLabel || undefined" />
          <NuxtLink :to="`/p/${product.slug}`">Ürüne git</NuxtLink>
        </template>
      </PageState>
    </div>
  </div>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  background: rgba(16, 16, 16, 0.45);
  z-index: 1200;
  display: grid;
  place-items: center;
}
.modal__card {
  width: min(92vw, 520px);
  background: #fff;
  padding: 20px;
}
.modal__card img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}
</style>
