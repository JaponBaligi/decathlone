<script setup lang="ts">
const auth = useAuthStore()
const router = useRouter()
const { validateField } = useFormValidation()
const error = ref('')
const form = reactive({
  firstName: auth.user?.firstName || '',
  lastName: auth.user?.lastName || '',
  phone: auth.user?.phone || '',
})

async function save() {
  error.value =
    validateField(form.firstName, { required: true }, 'Ad') ||
    validateField(form.lastName, { required: true }, 'Soyad') ||
    validateField(form.phone, { phone: true }, 'Telefon')
  if (error.value) return
  await auth.updateProfile(form)
  useToast().show('Profil güncellendi.', 'success')
}

async function logout() {
  await auth.logout()
  router.push('/giris')
}
</script>

<template>
  <div class="page">
    <h1>Hesabım</h1>
    <p v-if="auth.user">Merhaba, {{ auth.displayName }}</p>
    <form class="card" @submit.prevent="save">
      <FormField label="Ad" :error="''">
        <BaseInput v-model="form.firstName" />
      </FormField>
      <FormField label="Soyad">
        <BaseInput v-model="form.lastName" />
      </FormField>
      <FormField label="Telefon">
        <BaseInput v-model="form.phone" />
      </FormField>
      <FormError :message="error" />
      <BaseButton type="submit">Kaydet</BaseButton>
    </form>
    <BaseButton variant="secondary" @click="logout">Çıkış Yap</BaseButton>
  </div>
</template>

<style scoped>
.page {
  padding-block: var(--space-5);
  display: grid;
  gap: 16px;
  max-width: 480px;
}
.card {
  display: grid;
  gap: 12px;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 16px;
}
</style>
