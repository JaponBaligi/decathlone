<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })

usePageSeo({
  title: 'Adreslerim',
  description: 'Kayıtlı teslimat adresleriniz.',
})
</script>

<template>
  <AddressesView />
</template>
