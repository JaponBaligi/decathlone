<script setup lang="ts">
import { primaryNav } from '~/data/navMenus'

const ui = useUiStore()
</script>

<template>
  <div v-if="ui.mobileMenuOpen" class="drawer" @click.self="ui.mobileMenuOpen = false">
    <aside class="drawer__panel" role="dialog" aria-label="Mobil menü">
      <button type="button" @click="ui.mobileMenuOpen = false">Kapat</button>
      <nav>
        <NuxtLink v-for="item in primaryNav" :key="item.id" :to="item.to" @click="ui.mobileMenuOpen = false">
          {{ item.label }}
        </NuxtLink>
        <NuxtLink to="/tum-sporlar" @click="ui.mobileMenuOpen = false">Tüm sporlar</NuxtLink>
        <NuxtLink to="/deals" @click="ui.mobileMenuOpen = false">Fırsatlar</NuxtLink>
        <NuxtLink to="/magazalar" @click="ui.mobileMenuOpen = false">Mağazalar</NuxtLink>
      </nav>
    </aside>
  </div>
</template>

<style scoped>
.drawer {
  position: fixed;
  inset: 0;
  background: rgba(16, 16, 16, 0.4);
  z-index: 1200;
}
.drawer__panel {
  width: min(100%, 360px);
  height: 100%;
  background: #fff;
  padding: 20px;
}
nav {
  display: grid;
  gap: 12px;
  margin-top: 16px;
}
</style>
