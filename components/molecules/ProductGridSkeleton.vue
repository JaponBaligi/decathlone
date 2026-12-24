<script setup lang="ts">
withDefaults(defineProps<{ count?: number; columns?: number }>(), {
  count: 8,
  columns: 4,
})
</script>

<template>
  <div class="grid" :style="{ '--cols': String(columns) }" aria-hidden="true">
    <div v-for="n in count" :key="n" class="card">
      <BaseSkeleton class="card__image" />
      <BaseSkeleton class="card__line" />
      <BaseSkeleton class="card__line card__line--short" />
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  gap: 16px;
}
.card {
  display: grid;
  gap: 8px;
}
.card__image {
  min-height: 220px;
}
.card__line {
  min-height: 14px;
}
.card__line--short {
  width: 60%;
}
@media (max-width: 1100px) {
  .grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (max-width: 800px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
