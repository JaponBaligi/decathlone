<script setup lang="ts">
import type { Store } from '~/types'

const router = useRouter()
const cart = useCartStore()
const account = useAccountStore()
const ui = useUiStore()
const { validateField } = useFormValidation()
const { items, subtotalLabel } = storeToRefs(cart)
const stores = ref<Store[]>([])
const error = ref('')
const loading = ref(true)
const loadError = ref('')
const step = ref(1)
const form = reactive({
  deliveryType: 'home' as 'home' | 'store',
  paymentMethod: 'card',
  storeId: '',
  fullName: '',
  phone: '',
  city: 'İstanbul',
  district: '',
  line1: '',
  cardNumber: '',
  cardExpiry: '',
  cardCvc: '',
})

onMounted(async () => {
  loading.value = true
  loadError.value = ''
  try {
    await cart.fetchCart()
    await account.fetchAddresses()
    const { api } = useApi()
    stores.value = await api<Store[]>('/stores')
    if (stores.value[0]) form.storeId = String(stores.value[0].id)
    const def = account.addresses.find((a) => a.isDefault) || account.addresses[0]
    if (def) {
      form.fullName = def.fullName
      form.phone = def.phone
      form.city = def.city
      form.district = def.district
      form.line1 = def.line1
    }
  } catch (e) {
    loadError.value = e instanceof Error ? e.message : 'Ödeme bilgileri yüklenemedi.'
  } finally {
    loading.value = false
  }
})

function nextFromDelivery() {
  error.value = ''
  if (form.deliveryType === 'home') {
    error.value =
      validateField(form.fullName, { required: true }, 'Ad Soyad') ||
      validateField(form.phone, { required: true, phone: true }, 'Telefon') ||
      validateField(form.city, { required: true }, 'Şehir') ||
      validateField(form.district, { required: true }, 'İlçe') ||
      validateField(form.line1, { required: true }, 'Adres')
  }
  if (error.value) return
  step.value = 2
}

function nextFromPayment() {
  error.value =
    validateField(form.cardNumber, { required: true, minLength: 12 }, 'Kart numarası') ||
    validateField(form.cardExpiry, { required: true }, 'Son kullanma') ||
    validateField(form.cardCvc, { required: true, minLength: 3 }, 'CVC')
  if (error.value) return
  step.value = 3
}

async function placeOrder() {
  error.value = ''
  try {
    const order = await account.placeOrder({
      deliveryType: form.deliveryType,
      paymentMethod: form.paymentMethod,
      storeId: form.deliveryType === 'store' ? Number(form.storeId) : null,
      address:
        form.deliveryType === 'home'
          ? {
              fullName: form.fullName,
              phone: form.phone,
              city: form.city,
              district: form.district,
              line1: form.line1,
            }
          : null,
    })
    router.push(`/siparis/${order.orderNumber}`)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Sipariş oluşturulamadı.'
  }
}
</script>

<template>
  <div class="container checkout">
    <h1>Ödeme</h1>
    <PageState :loading="loading" :error="loadError">
    <p>Adım {{ step }} / 3</p>
    <form class="checkout__grid" @submit.prevent="step === 3 ? placeOrder() : undefined">
      <section>
        <div v-if="step === 1">
          <h2>Teslimat</h2>
          <label class="radio"><input v-model="form.deliveryType" type="radio" value="home" /> Adrese teslim</label>
          <label class="radio"><input v-model="form.deliveryType" type="radio" value="store" /> Mağazadan teslim</label>
          <div v-if="form.deliveryType === 'home'" class="fields">
            <BaseButton type="button" variant="secondary" @click="ui.addressModalOpen = true">Adres ekle</BaseButton>
            <FormField label="Ad Soyad"><BaseInput v-model="form.fullName" /></FormField>
            <FormField label="Telefon"><BaseInput v-model="form.phone" /></FormField>
            <FormField label="Şehir"><BaseInput v-model="form.city" /></FormField>
            <FormField label="İlçe"><BaseInput v-model="form.district" /></FormField>
            <FormField label="Adres"><BaseInput v-model="form.line1" /></FormField>
          </div>
          <div v-else class="fields">
            <BaseSelect
              v-model="form.storeId"
              :options="stores.map((s) => ({ value: String(s.id), label: `${s.name} — ${s.city}` }))"
            />
          </div>
          <BaseButton type="button" @click="nextFromDelivery">Ödemeye geç</BaseButton>
        </div>

        <div v-else-if="step === 2">
          <h2>Ödeme (simülasyon)</h2>
          <FormField label="Kart numarası"><BaseInput v-model="form.cardNumber" /></FormField>
          <div class="row">
            <FormField label="AA/YY"><BaseInput v-model="form.cardExpiry" /></FormField>
            <FormField label="CVC"><BaseInput v-model="form.cardCvc" /></FormField>
          </div>
          <BaseButton type="button" variant="secondary" @click="step = 1">Geri</BaseButton>
          <BaseButton type="button" @click="nextFromPayment">Özeti gör</BaseButton>
        </div>

        <div v-else>
          <h2>Onay</h2>
          <p>Teslimat: {{ form.deliveryType === 'home' ? 'Adrese teslim' : 'Mağazadan teslim' }}</p>
          <p>Ödeme simüle edilir. Gerçek tahsilat yapılmaz.</p>
          <BaseButton type="button" variant="secondary" @click="step = 2">Geri</BaseButton>
          <BaseButton type="submit">Siparişi Onayla</BaseButton>
        </div>
        <FormError :message="error" />
      </section>
      <OrderSummary :items="items" :subtotal-label="subtotalLabel" />
    </form>
    </PageState>
  </div>
</template>

<style scoped>
.checkout {
  padding-block: var(--space-5);
}
.checkout__grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: var(--space-5);
}
section {
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
}
.fields,
.row {
  display: grid;
  gap: var(--space-3);
  margin: var(--space-3) 0 var(--space-4);
}
.row {
  grid-template-columns: 1fr 1fr;
}
.radio {
  display: block;
  margin-bottom: var(--space-2);
}
@media (max-width: 900px) {
  .checkout__grid {
    grid-template-columns: 1fr;
  }
}
</style>
