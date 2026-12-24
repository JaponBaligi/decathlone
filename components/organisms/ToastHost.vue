<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div class="toasts" aria-live="polite">
    <p v-for="toast in ui.toasts" :key="toast.id" class="toast" :class="`toast--${toast.tone}`">
      {{ toast.text }}
    </p>
  </div>
</template>

<style scoped>
.toasts {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 1300;
  display: grid;
  gap: 8px;
}
.toast {
  margin: 0;
  background: #101010;
  color: #fff;
  padding: 12px 16px;
  border-radius: 8px;
  min-width: 220px;
}
.toast--success {
  background: #026e52;
}
.toast--error {
  background: #d70321;
}
</style>
