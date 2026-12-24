<script setup lang="ts">
const auth = useAuthStore()
const router = useRouter()
const ui = useUiStore()
const { validateField } = useFormValidation()
const error = ref('')
const form = reactive({ email: '', password: '' })

async function submit() {
  error.value =
    validateField(form.email, { required: true, email: true }, 'E-posta') ||
    validateField(form.password, { required: true, minLength: 6 }, 'Şifre')
  if (error.value) return
  try {
    await auth.login(form)
    ui.loginModalOpen = false
    const redirect = String(useRoute().query.redirect || '/hesabim')
    router.push(redirect)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Giriş başarısız.'
  }
}
</script>

<template>
  <div class="page">
    <form class="card" @submit.prevent="submit">
      <h1>Giriş Yap</h1>
      <FormField label="E-posta">
        <BaseInput v-model="form.email" type="email" />
      </FormField>
      <FormField label="Şifre">
        <BaseInput v-model="form.password" type="password" />
      </FormField>
      <BaseButton type="submit" block>Giriş</BaseButton>
      <FormError :message="error" />
      <p><NuxtLink to="/sifremi-unuttum">Şifremi unuttum</NuxtLink></p>
      <p>Hesabın yok mu? <NuxtLink to="/kayit">Kayıt ol</NuxtLink></p>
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
</style>
