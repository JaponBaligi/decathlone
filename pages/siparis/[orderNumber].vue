<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: 'auth' })
const route = useRoute()
const orderNumber = computed(() => String(route.params.orderNumber || ''))

usePageSeo({
  title: () => `Sipariş onayı ${orderNumber.value}`,
  description: 'Sipariş onay bilgisi.',
})
</script>

<template>
  <OrderSuccessView :order-number="orderNumber" />
</template>
