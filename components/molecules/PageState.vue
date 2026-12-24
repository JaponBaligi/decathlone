<script setup lang="ts">
defineProps<{
  loading?: boolean
  error?: string
  empty?: boolean
  emptyTitle?: string
  emptyText?: string
}>()
</script>

<template>
  <div v-if="loading" class="state" role="status" aria-live="polite">
    <BaseSpinner />
    <span>Yükleniyor…</span>
  </div>
  <EmptyState v-else-if="error" title="Bir hata oluştu" :text="error" />
  <EmptyState v-else-if="empty" :title="emptyTitle || 'Kayıt bulunamadı'" :text="emptyText">
    <slot name="empty" />
  </EmptyState>
  <slot v-else />
</template>

<style scoped>
.state {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 160px;
  color: var(--color-muted);
}
</style>
