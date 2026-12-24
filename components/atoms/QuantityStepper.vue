<script setup lang="ts">
defineProps<{ modelValue: number; min?: number; max?: number }>()
defineEmits<{ 'update:modelValue': [value: number] }>()
</script>

<template>
  <div class="qty">
    <button type="button" :disabled="modelValue <= (min || 1)" @click="$emit('update:modelValue', modelValue - 1)">−</button>
    <span>{{ modelValue }}</span>
    <button type="button" :disabled="max != null && modelValue >= max" @click="$emit('update:modelValue', modelValue + 1)">+</button>
  </div>
</template>

<style scoped>
.qty {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.qty button {
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-border);
  background: #fff;
  cursor: pointer;
}
</style>
