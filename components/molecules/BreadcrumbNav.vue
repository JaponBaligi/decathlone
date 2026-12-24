<script setup lang="ts">
defineProps<{ items: Array<{ label: string; to?: string }> }>()
</script>

<template>
  <nav class="crumb" aria-label="Breadcrumb">
    <template v-for="(item, i) in items" :key="item.label">
      <NuxtLink v-if="item.to" :to="item.to">{{ item.label }}</NuxtLink>
      <span v-else>{{ item.label }}</span>
      <span v-if="i < items.length - 1" aria-hidden="true">/</span>
    </template>
  </nav>
</template>

<style scoped>
.crumb {
  display: flex;
  gap: 8px;
  font-size: 14px;
  color: var(--color-muted);
}
</style>
