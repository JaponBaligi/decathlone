<script setup lang="ts">
import type { Sport } from '~/types'

defineProps<{ sports: Sport[] }>()
</script>

<template>
  <div class="container page">
    <h1>Tüm Sporlar</h1>
    <PageState :empty="!sports.length" empty-title="Spor bulunamadı">
      <div class="grid">
        <NuxtLink
          v-for="sport in sports"
          :key="sport.slug"
          :to="`/tum-sporlar/${sport.slug}`"
          class="item"
        >
          {{ sport.name }}
        </NuxtLink>
      </div>
    </PageState>
  </div>
</template>

<style scoped>
.page {
  padding-block: var(--space-5);
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: var(--space-3);
}
.item {
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  font-weight: 700;
}
</style>
