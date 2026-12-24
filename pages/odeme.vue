<script setup lang="ts">
definePageMeta({
  layout: 'checkout',
  middleware: ['auth', 'cart-not-empty'],
})

usePageSeo({
  title: 'Ödeme',
  description: 'Adres, kargo ve ödeme adımları.',
})
</script>

<template>
  <CheckoutView />
</template>
