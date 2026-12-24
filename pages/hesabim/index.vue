<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })

usePageSeo({
  title: 'Hesabım',
  description: 'Profil bilgilerinizi yönetin.',
})
</script>

<template>
  <AccountView />
</template>
