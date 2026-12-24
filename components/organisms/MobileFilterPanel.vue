<script setup lang="ts">
defineProps<{ filters: import('~/types').FilterResponse; modelValue: Record<string, unknown> }>()
const emit = defineEmits<{
  'update:modelValue': [value: Record<string, unknown>]
  apply: []
  reset: []
}>()
const ui = useUiStore()
</script>

<template>
  <div v-if="ui.filterPanelOpen" class="panel">
    <header>
      <h2>Filtreler</h2>
      <CloseButton @click="ui.filterPanelOpen = false" />
    </header>
    <FilterSidebar
      :filters="filters"
      :model-value="modelValue"
      @update:model-value="emit('update:modelValue', $event)"
      @apply="emit('apply'); ui.filterPanelOpen = false"
      @reset="emit('reset')"
    />
  </div>
</template>

<style scoped>
.panel {
  position: fixed;
  inset: 0;
  background: #fff;
  z-index: 1200;
  padding: 16px;
  overflow: auto;
}
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
