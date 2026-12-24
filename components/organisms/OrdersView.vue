<script setup lang="ts">
const account = useAccountStore()
const loading = ref(true)
const loadError = ref('')

onMounted(async () => {
  try {
    await account.fetchOrders()
  } catch (e) {
    loadError.value = e instanceof Error ? e.message : 'Siparişler yüklenemedi.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="page">
    <h1>Siparişlerim</h1>
    <PageState :loading="loading" :error="loadError" :empty="!account.orders.length" empty-title="Henüz sipariş yok.">
      <ul class="list">
        <li v-for="o in account.orders" :key="o.id">
          <NuxtLink :to="`/hesabim/siparisler/${o.orderNumber}`">
            {{ o.orderNumber }} — {{ o.totalLabel }} — {{ o.status }}
          </NuxtLink>
        </li>
      </ul>
    </PageState>
  </div>
</template>

<style scoped>
.page {
  padding-block: var(--space-5);
}
.list {
  list-style: none;
  padding: 0;
  display: grid;
  gap: var(--space-2);
}
.list a {
  display: block;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-3);
  font-weight: 600;
}
</style>
