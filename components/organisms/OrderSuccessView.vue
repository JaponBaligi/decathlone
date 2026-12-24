<script setup lang="ts">
import type { Order } from '~/types'

const props = defineProps<{ orderNumber: string }>()
const account = useAccountStore()
const order = ref<Order | null>(null)
const loading = ref(true)
const loadError = ref('')

watch(
  () => props.orderNumber,
  async (value) => {
    loading.value = true
    loadError.value = ''
    try {
      order.value = value ? await account.getOrder(value) : null
    } catch (e) {
      order.value = null
      loadError.value = e instanceof Error ? e.message : 'Sipariş yüklenemedi.'
    } finally {
      loading.value = false
    }
  },
  { immediate: true },
)
</script>

<template>
  <div class="container page">
    <h1>Siparişiniz alındı</h1>
    <PageState :loading="loading" :error="loadError" :empty="!order" empty-title="Sipariş bulunamadı.">
      <div v-if="order" class="card">
        <p>Sipariş no: <strong>{{ order.orderNumber }}</strong></p>
        <p>Durum: {{ order.status }}</p>
        <p>Toplam: {{ order.totalLabel }}</p>
        <ul>
          <li v-for="(item, i) in order.items" :key="i">
            {{ item.productName }} ({{ item.color }}/{{ item.size }}) × {{ item.quantity }}
          </li>
        </ul>
        <NuxtLink to="/tum-urunler"><BaseButton>Alışverişe devam</BaseButton></NuxtLink>
      </div>
    </PageState>
  </div>
</template>

<style scoped>
.page {
  padding-block: var(--space-5);
}
.card {
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  display: grid;
  gap: 8px;
}
</style>
