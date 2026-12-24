<script setup lang="ts">
import { sendPasswordResetEmail } from 'firebase/auth'

const { validateField } = useFormValidation()
const email = ref('')
const sent = ref(false)
const error = ref('')

async function submit() {
  error.value = validateField(email.value, { required: true, email: true }, 'E-posta')
  if (error.value) return
  const { $firebaseEnabled, $firebaseAuth } = useNuxtApp()
  try {
    if ($firebaseEnabled && $firebaseAuth) {
      await sendPasswordResetEmail($firebaseAuth, email.value)
    }
    sent.value = true
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'İstek gönderilemedi.'
  }
}
</script>

<template>
  <div class="page">
    <form class="card" @submit.prevent="submit">
      <h1>Şifremi Unuttum</h1>
      <p>E-posta adresine sıfırlama bağlantısı gönderilir. Demo kipinde gerçek posta gitmez.</p>
      <FormField label="E-posta">
        <BaseInput v-model="email" type="email" />
      </FormField>
      <BaseButton type="submit" block>Gönder</BaseButton>
      <FormError :message="error" />
      <p v-if="sent" class="ok">Talep alındı.</p>
    </form>
  </div>
</template>

<style scoped>
.page {
  padding-block: var(--space-6);
  display: grid;
  place-items: center;
}
.card {
  width: min(100%, 420px);
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
  display: grid;
  gap: var(--space-3);
}
.ok {
  color: var(--color-success);
}
</style>
