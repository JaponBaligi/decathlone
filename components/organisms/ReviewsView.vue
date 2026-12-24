<script setup lang="ts">
const account = useAccountStore()
const auth = useAuthStore()
const loading = ref(true)
const loadError = ref('')

onMounted(async () => {
  try {
    await account.fetchReviews()
  } catch (e) {
    loadError.value = e instanceof Error ? e.message : 'Yorumlar yüklenemedi.'
  } finally {
    loading.value = false
  }
})

const mine = computed(() => account.reviews.filter((r) => r.userId === auth.user?.uid))
</script>

<template>
  <div class="page">
    <h1>Yorumlarım</h1>
    <PageState :loading="loading" :error="loadError" :empty="!mine.length" empty-title="Henüz yorum yok.">
      <ReviewCard v-for="review in mine" :key="review.id" :review="review" />
    </PageState>
  </div>
</template>

<style scoped>
.page {
  padding-block: 24px;
  display: grid;
  gap: 12px;
}
</style>
