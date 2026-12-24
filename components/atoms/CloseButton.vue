<script setup lang="ts">
defineEmits<{ click: [] }>()
</script>

<template>
  <button type="button" class="close" aria-label="Kapat" @click="$emit('click')">×</button>
</template>

<style scoped>
.close {
  width: 36px;
  height: 36px;
  border: 0;
  background: transparent;
  font-size: 24px;
  cursor: pointer;
}
</style>
