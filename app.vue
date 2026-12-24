<script setup lang="ts">
import CookieBanner from '~/components/organisms/CookieBanner.vue'
import ToastHost from '~/components/organisms/ToastHost.vue'
import MiniCartDrawer from '~/components/organisms/MiniCartDrawer.vue'
import MobileMenuDrawer from '~/components/organisms/MobileMenuDrawer.vue'
import LoginModal from '~/components/organisms/LoginModal.vue'
import QuickViewModal from '~/components/organisms/QuickViewModal.vue'
import AddressModal from '~/components/organisms/AddressModal.vue'
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <ClientOnly>
    <CookieBanner />
    <ToastHost />
    <MiniCartDrawer />
    <MobileMenuDrawer />
    <LoginModal />
    <QuickViewModal />
    <AddressModal />
  </ClientOnly>
</template>
