<script setup lang="ts">
defineProps<{ size: string; active?: boolean }>()
defineEmits<{ select: [] }>()
</script>

<template>
  <button type="button" class="chip" :class="{ active }" :aria-pressed="active" @click="$emit('select')">
    {{ size }}
  </button>
</template>

<style scoped>
.chip {
  min-width: 44px;
  border: 1px solid var(--color-border);
  background: #fff;
  padding: 8px 10px;
  cursor: pointer;
}
.chip.active {
  border-color: #101010;
  font-weight: 700;
}
</style>
