<script setup lang="ts">
import type { Review } from '~/types'

defineProps<{ review: Review }>()
</script>

<template>
  <article class="card">
    <RatingStars :rating="review.rating" />
    <h3>{{ review.title }}</h3>
    <p>{{ review.body }}</p>
    <small>{{ review.author }}</small>
  </article>
</template>

<style scoped>
.card {
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 12px;
}
.card h3 {
  margin: 8px 0 4px;
}
</style>
