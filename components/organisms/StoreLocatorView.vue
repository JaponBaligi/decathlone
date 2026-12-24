<script setup lang="ts">
import type { Store } from '~/types'

const props = defineProps<{ initial?: Store[] }>()
const stores = ref<Store[]>(props.initial || [])
const cities = ref<string[]>([])
const city = ref('')
const q = ref('')
const loading = ref(!props.initial?.length)
const loadError = ref('')
const debouncedQ = useDebounce(q, 250)

async function load() {
  loading.value = true
  loadError.value = ''
  try {
    const { api } = useApi()
    const params = new URLSearchParams()
    if (city.value) params.set('city', city.value)
    if (debouncedQ.value) params.set('q', debouncedQ.value)
    stores.value = await api<Store[]>(`/stores?${params}`)
  } catch (e) {
    loadError.value = e instanceof Error ? e.message : 'Mağazalar yüklenemedi.'
    stores.value = []
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  try {
    const { api } = useApi()
    cities.value = await api<string[]>('/stores/cities')
    if (!stores.value.length) await load()
    else loading.value = false
  } catch (e) {
    loadError.value = e instanceof Error ? e.message : 'Mağazalar yüklenemedi.'
    loading.value = false
  }
})
watch([city, debouncedQ], load)
</script>

<template>
  <div class="container page">
    <h1>Mağazalar</h1>
    <div class="filters">
      <BaseSelect v-model="city" :options="[{ value: '', label: 'Tüm şehirler' }, ...cities.map((c) => ({ value: c, label: c }))]" />
      <BaseInput v-model="q" placeholder="Mağaza ara..." />
    </div>
    <PageState :loading="loading" :error="loadError" :empty="!stores.length" empty-title="Mağaza bulunamadı">
      <div class="grid">
        <StoreCard v-for="store in stores" :key="store.id" :store="store" />
      </div>
    </PageState>
  </div>
</template>

<style scoped>
.page {
  padding-block: var(--space-5);
}
.filters {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: var(--space-3);
}
@media (max-width: 700px) {
  .filters {
    grid-template-columns: 1fr;
  }
}
</style>
