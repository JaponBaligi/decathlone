<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })

usePageSeo({
  title: 'Favorilerim',
  description: 'Hesabınızdaki favori ürünler.',
})
</script>

<template>
  <WishlistView />
</template>
