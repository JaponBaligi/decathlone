<script setup lang="ts">
const account = useAccountStore()
const ui = useUiStore()
const loading = ref(true)
const loadError = ref('')

onMounted(async () => {
  try {
    await account.fetchAddresses()
  } catch (e) {
    loadError.value = e instanceof Error ? e.message : 'Adresler yüklenemedi.'
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="page">
    <h1>Adreslerim</h1>
    <PageState
      :loading="loading"
      :error="loadError"
      :empty="!account.addresses.length"
      empty-title="Kayıtlı adres yok"
      empty-text="Teslimat için yeni bir adres ekleyin."
    >
      <ul class="list">
        <li v-for="a in account.addresses" :key="a.id">
          <AddressCard :address="a" @remove="account.removeAddress(a.id)" />
        </li>
      </ul>
    </PageState>
    <BaseButton @click="ui.addressModalOpen = true">Yeni adres</BaseButton>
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
  margin-bottom: 16px;
}
</style>
