<script setup lang="ts">
import type { Store } from '~/types'

const props = defineProps<{ slug: string; initial?: Store | null }>()
const store = ref<Store | null>(props.initial || null)
const loading = ref(!props.initial)
const loadError = ref('')

watch(
  () => props.slug,
  async (slug) => {
    if (props.initial?.slug === slug) {
      store.value = props.initial
      loading.value = false
      return
    }
    loading.value = true
    loadError.value = ''
    try {
      const { api } = useApi()
      store.value = await api<Store>(`/stores/${slug}`)
    } catch (e) {
      store.value = null
      loadError.value = e instanceof Error ? e.message : 'Mağaza yüklenemedi.'
    } finally {
      loading.value = false
    }
  },
  { immediate: true },
)
</script>

<template>
  <div class="container page">
    <PageState :loading="loading" :error="loadError" :empty="!store" empty-title="Mağaza bulunamadı">
      <template v-if="store">
        <h1>{{ store.name }}</h1>
        <p>{{ store.address }}</p>
        <p>{{ store.district }} / {{ store.city }}</p>
        <p>Telefon: {{ store.phone }}</p>
        <p>Çalışma saatleri: {{ store.hours }}</p>
        <p>Servisler: {{ store.services.join(', ') }}</p>
        <p class="map">Harita: {{ store.lat }}, {{ store.lng }}</p>
      </template>
    </PageState>
  </div>
</template>

<style scoped>
.page {
  padding-block: var(--space-5);
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  margin-top: var(--space-5);
}
.map {
  margin-top: var(--space-4);
  color: var(--color-muted);
}
</style>
