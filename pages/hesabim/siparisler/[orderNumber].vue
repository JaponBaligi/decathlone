<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const route = useRoute()
const orderNumber = computed(() => String(route.params.orderNumber || ''))

usePageSeo({
  title: () => `Sipariş ${orderNumber.value}`,
  description: 'Sipariş detayı.',
})
</script>

<template>
  <OrderSuccessView :order-number="orderNumber" />
</template>
