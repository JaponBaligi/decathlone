<script setup lang="ts">
defineProps<{ message?: string }>()
</script>

<template>
  <p v-if="message" class="err">{{ message }}</p>
</template>

<style scoped>
.err {
  color: var(--color-danger);
  margin: 0;
  font-size: 14px;
}
</style>
