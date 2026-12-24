<script setup lang="ts">
setResponseStatus(404)

usePageSeo({
  title: 'Sayfa bulunamadı',
  description: 'Aradığınız sayfa bulunamadı.',
})
</script>

<template>
  <NotFoundView />
</template>
