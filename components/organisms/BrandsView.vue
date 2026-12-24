<script setup lang="ts">
import type { Brand } from '~/types'

defineProps<{ brands: Brand[] }>()
</script>

<template>
  <div class="container page">
    <h1>Markalar</h1>
    <PageState :empty="!brands.length" empty-title="Marka bulunamadı">
      <div class="grid">
        <NuxtLink v-for="brand in brands" :key="brand.slug" :to="`/marka/${brand.slug}`" class="item">
          {{ brand.name }}
        </NuxtLink>
      </div>
    </PageState>
  </div>
</template>

<style scoped>
.page {
  padding-block: 32px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px;
}
.item {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 16px;
  font-weight: 700;
  background: #fff;
}
</style>
