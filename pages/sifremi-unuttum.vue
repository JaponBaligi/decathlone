<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })

usePageSeo({
  title: 'Şifremi unuttum',
  description: 'Şifre sıfırlama bağlantısı isteyin.',
})
</script>

<template>
  <ForgotPasswordView />
</template>
