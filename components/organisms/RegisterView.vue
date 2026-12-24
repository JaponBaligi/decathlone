<script setup lang="ts">
const auth = useAuthStore()
const router = useRouter()
const { validateField } = useFormValidation()
const error = ref('')
const accepted = ref(false)
const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
})

async function submit() {
  error.value =
    validateField(form.firstName, { required: true }, 'Ad') ||
    validateField(form.lastName, { required: true }, 'Soyad') ||
    validateField(form.email, { required: true, email: true }, 'E-posta') ||
    validateField(form.phone, { required: true, phone: true }, 'Telefon') ||
    validateField(form.password, { required: true, minLength: 6 }, 'Şifre')
  if (!accepted.value) error.value = error.value || 'Sözleşmeyi kabul edin.'
  if (error.value) return
  try {
    await auth.register(form)
    router.push('/hesabim')
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Kayıt başarısız.'
  }
}
</script>

<template>
  <div class="page">
    <form class="card" @submit.prevent="submit">
      <h1>Üye Ol</h1>
      <FormField label="Ad"><BaseInput v-model="form.firstName" /></FormField>
      <FormField label="Soyad"><BaseInput v-model="form.lastName" /></FormField>
      <FormField label="E-posta"><BaseInput v-model="form.email" type="email" /></FormField>
      <FormField label="Telefon"><BaseInput v-model="form.phone" /></FormField>
      <FormField label="Şifre"><BaseInput v-model="form.password" type="password" /></FormField>
      <BaseCheckbox v-model="accepted">Üyelik sözleşmesini ve KVKK metnini okudum.</BaseCheckbox>
      <BaseButton type="submit" block>Kayıt Ol</BaseButton>
      <FormError :message="error" />
      <p>Zaten üye misin? <NuxtLink to="/giris">Giriş yap</NuxtLink></p>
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
