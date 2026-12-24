<template>
  <div class="skeleton" />
</template>

<style scoped>
.skeleton {
  background: linear-gradient(90deg, #eee, #f7f7f7, #eee);
  background-size: 200% 100%;
  animation: pulse 1.2s ease-in-out infinite;
  min-height: 16px;
  border-radius: 4px;
}
@keyframes pulse {
  0% {
    background-position: 100% 0;
  }
  100% {
    background-position: -100% 0;
  }
}
</style>
