<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })

usePageSeo({
  title: 'Yorumlarım',
  description: 'Yazdığınız ürün değerlendirmeleri.',
})
</script>

<template>
  <ReviewsView />
</template>
