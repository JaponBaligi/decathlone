<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })

usePageSeo({
  title: 'Siparişlerim',
  description: 'Sipariş geçmişiniz.',
})
</script>

<template>
  <OrdersView />
</template>
