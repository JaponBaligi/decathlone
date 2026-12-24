<script setup lang="ts">
defineProps<{ label: string; error?: string }>()
</script>

<template>
  <label class="field">
    <span>{{ label }}</span>
    <slot />
    <FormError :message="error" />
  </label>
</template>

<style scoped>
.field {
  display: grid;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
}
</style>
