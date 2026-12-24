<script setup lang="ts">
import BaseButton from '~/components/atoms/BaseButton.vue'
</script>

<template>
  <div class="container page">
    <h1>404</h1>
    <p>Aradığınız sayfa bulunamadı.</p>
    <NuxtLink to="/"><BaseButton>Ana sayfaya dön</BaseButton></NuxtLink>
  </div>
</template>

<style scoped>
.page {
  padding-block: var(--space-7);
  text-align: center;
}
</style>
