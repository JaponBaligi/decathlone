<script setup lang="ts">
const { validateField } = useFormValidation()
const sent = ref(false)
const error = ref('')
const form = reactive({ name: '', email: '', message: '' })

function submit() {
  error.value =
    validateField(form.name, { required: true }, 'Ad') ||
    validateField(form.email, { required: true, email: true }, 'E-posta') ||
    validateField(form.message, { required: true, minLength: 10 }, 'Mesaj')
  if (error.value) return
  sent.value = true
}
</script>

<template>
  <div class="container page">
    <h1>İletişim</h1>
    <p>Müşteri hizmetleri: destek@decathlon.local</p>
    <form class="card" @submit.prevent="submit">
      <FormField label="Ad"><BaseInput v-model="form.name" /></FormField>
      <FormField label="E-posta"><BaseInput v-model="form.email" type="email" /></FormField>
      <FormField label="Mesaj"><BaseInput v-model="form.message" /></FormField>
      <BaseButton type="submit">Gönder</BaseButton>
      <FormError :message="error" />
      <p v-if="sent">Mesajınız alındı. Bu form eğitim amaçlıdır.</p>
    </form>
  </div>
</template>

<style scoped>
.page {
  padding-block: 32px 64px;
}
.card {
  max-width: 480px;
  display: grid;
  gap: 12px;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 16px;
}
</style>
