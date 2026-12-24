<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div v-if="ui.loginModalOpen" class="modal" @click.self="ui.loginModalOpen = false">
    <div class="modal__card">
      <LoginView />
    </div>
  </div>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  background: rgba(16, 16, 16, 0.45);
  z-index: 1200;
  display: grid;
  place-items: center;
  padding: 16px;
}
.modal__card {
  width: min(100%, 460px);
  background: #fff;
}
</style>
