<script setup lang="ts">
const auth = useAuthStore()
const favorites = useFavoritesStore()
const loading = ref(false)
const loadError = ref('')

onMounted(async () => {
  if (!auth.isAuthenticated) return
  loading.value = true
  try {
    await favorites.fetchFavorites()
  } catch (e) {
    loadError.value = e instanceof Error ? e.message : 'Favoriler yüklenemedi.'
  } finally {
    loading.value = false
  }
})

const products = computed(() =>
  favorites.items.map((item) => ({
    id: item.productId,
    slug: item.slug,
    name: item.name,
    imageUrl: item.imageUrl,
    priceLabel: item.priceLabel,
    brand: '',
    rating: 0,
    reviewCount: 0,
    compareAtLabel: null,
    discountPercent: null,
    isDeal: false,
    isNew: false,
    freeStorePickup: false,
  })),
)
</script>

<template>
  <div class="page">
    <h1>Favoriler</h1>
    <PageState
      v-if="!auth.isAuthenticated"
      empty
      empty-title="Favorileri görmek için giriş yapın."
    >
      <template #empty>
        <NuxtLink to="/giris"><BaseButton>Giriş</BaseButton></NuxtLink>
      </template>
    </PageState>
    <PageState v-else :loading="loading" :error="loadError" :empty="!products.length" empty-title="Favori listeniz boş">
      <ProductGrid :products="products" />
    </PageState>
  </div>
</template>

<style scoped>
.page {
  padding-block: var(--space-5);
}
</style>
