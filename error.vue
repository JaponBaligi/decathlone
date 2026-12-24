<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const title = computed(() => (props.error.statusCode === 404 ? 'Sayfa bulunamadı' : 'Bir hata oluştu'))

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="page">
    <h1>{{ error.statusCode }} — {{ title }}</h1>
    <p>{{ error.message || 'İstek tamamlanamadı.' }}</p>
    <button type="button" @click="goHome">Ana sayfaya dön</button>
  </div>
</template>

<style scoped>
.page {
  padding: 64px 24px;
  text-align: center;
  font-family: sans-serif;
}
button {
  margin-top: 16px;
  padding: 10px 16px;
  border: 0;
  background: #3643ba;
  color: #fff;
  cursor: pointer;
}
</style>
