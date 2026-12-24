<script setup lang="ts">
import type { Address } from '~/types'

defineProps<{ address: Address }>()
defineEmits<{ remove: [] }>()
</script>

<template>
  <article class="card">
    <div>
      <strong>{{ address.title }}</strong> — {{ address.fullName }}
      <p>{{ address.line1 }}, {{ address.district }}/{{ address.city }}</p>
    </div>
    <BaseButton variant="ghost" @click="$emit('remove')">Sil</BaseButton>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 12px;
}
.card p {
  margin: 4px 0 0;
  color: var(--color-muted);
}
</style>
