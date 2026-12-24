<script setup lang="ts">
defineProps<{ percent: number }>()
</script>

<template>
  <span class="badge">%{{ percent }}</span>
</template>

<style scoped>
.badge {
  background: #ffcd4e;
  color: #101010;
  font-size: 12px;
  font-weight: 700;
  padding: 2px 6px;
}
</style>
