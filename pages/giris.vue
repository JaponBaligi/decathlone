<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })

usePageSeo({
  title: 'Giriş',
  description: 'Decathlon hesabınıza giriş yapın.',
})
</script>

<template>
  <LoginView />
</template>
