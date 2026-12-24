<script setup lang="ts">
const props = defineProps<{ productId: number; productSlug: string }>()
const account = useAccountStore()
const auth = useAuthStore()
const { validateField } = useFormValidation()
const error = ref('')
const loading = ref(true)
const loadError = ref('')
const form = reactive({ rating: 5, title: '', body: '' })

onMounted(async () => {
  try {
    await account.fetchReviews(props.productSlug)
  } catch (e) {
    loadError.value = e instanceof Error ? e.message : 'Yorumlar yüklenemedi.'
  } finally {
    loading.value = false
  }
})

async function submit() {
  error.value =
    validateField(form.title, { required: true }, 'Başlık') ||
    validateField(form.body, { required: true, minLength: 8 }, 'Yorum')
  if (error.value) return
  try {
    await account.addReview({
      productId: props.productId,
      productSlug: props.productSlug,
      rating: Number(form.rating),
      title: form.title,
      body: form.body,
    })
    form.title = ''
    form.body = ''
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Yorum kaydedilemedi.'
  }
}
</script>

<template>
  <section class="reviews">
    <h2>Yorumlar</h2>
    <PageState
      :loading="loading"
      :error="loadError"
      :empty="!account.reviews.length"
      empty-title="Bu ürün için henüz yorum yok."
    >
      <ReviewCard v-for="review in account.reviews" :key="review.id" :review="review" />
    </PageState>
    <form v-if="auth.isAuthenticated" class="reviews__form" @submit.prevent="submit">
      <FormField label="Puan">
        <BaseSelect
          :model-value="String(form.rating)"
          :options="[5, 4, 3, 2, 1].map((n) => ({ value: String(n), label: String(n) }))"
          @update:model-value="form.rating = Number($event)"
        />
      </FormField>
      <FormField label="Başlık"><BaseInput v-model="form.title" /></FormField>
      <FormField label="Yorum"><BaseInput v-model="form.body" /></FormField>
      <FormError :message="error" />
      <BaseButton type="submit">Yorum gönder</BaseButton>
    </form>
    <p v-else>Yorum yazmak için giriş yapın.</p>
  </section>
</template>

<style scoped>
.reviews {
  margin: 32px 0;
  display: grid;
  gap: 12px;
}
.reviews__form {
  display: grid;
  gap: 12px;
  max-width: 480px;
}
</style>
