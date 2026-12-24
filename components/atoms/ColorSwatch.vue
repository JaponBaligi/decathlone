<script setup lang="ts">
defineProps<{ color: string; active?: boolean }>()
defineEmits<{ select: [] }>()
</script>

<template>
  <button type="button" class="swatch" :class="{ active }" :aria-pressed="active" @click="$emit('select')">
    {{ color }}
  </button>
</template>

<style scoped>
.swatch {
  border: 1px solid var(--color-border);
  background: #fff;
  padding: 6px 10px;
  cursor: pointer;
}
.swatch.active {
  border-color: #101010;
  font-weight: 700;
}
</style>
