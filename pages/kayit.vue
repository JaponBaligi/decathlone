<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })

usePageSeo({
  title: 'Kayıt',
  description: 'Yeni Decathlon hesabı oluşturun.',
})
</script>

<template>
  <RegisterView />
</template>
