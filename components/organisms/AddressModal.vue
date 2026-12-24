<script setup lang="ts">
const ui = useUiStore()
const account = useAccountStore()
const { validateField } = useFormValidation()
const error = ref('')
const form = reactive({
  title: 'Ev',
  fullName: '',
  phone: '',
  city: '',
  district: '',
  line1: '',
  isDefault: true,
})

async function save() {
  error.value =
    validateField(form.fullName, { required: true }, 'Ad Soyad') ||
    validateField(form.phone, { required: true, phone: true }, 'Telefon') ||
    validateField(form.city, { required: true }, 'Şehir') ||
    validateField(form.district, { required: true }, 'İlçe') ||
    validateField(form.line1, { required: true }, 'Adres')
  if (error.value) return
  await account.saveAddress(form)
  ui.addressModalOpen = false
}
</script>

<template>
  <div v-if="ui.addressModalOpen" class="modal" @click.self="ui.addressModalOpen = false">
    <form class="modal__card" @submit.prevent="save">
      <h2>Yeni adres</h2>
      <FormField label="Başlık"><BaseInput v-model="form.title" /></FormField>
      <FormField label="Ad Soyad"><BaseInput v-model="form.fullName" /></FormField>
      <FormField label="Telefon"><BaseInput v-model="form.phone" /></FormField>
      <FormField label="Şehir"><BaseInput v-model="form.city" /></FormField>
      <FormField label="İlçe"><BaseInput v-model="form.district" /></FormField>
      <FormField label="Adres"><BaseInput v-model="form.line1" /></FormField>
      <FormError :message="error" />
      <BaseButton type="submit">Kaydet</BaseButton>
    </form>
  </div>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  background: rgba(16, 16, 16, 0.45);
  z-index: 1200;
  display: grid;
  place-items: center;
  padding: 16px;
}
.modal__card {
  width: min(100%, 460px);
  background: #fff;
  padding: 20px;
  display: grid;
  gap: 12px;
}
</style>
