<template>
  <nav class="account-nav" aria-label="Hesap menüsü">
    <NuxtLink to="/hesabim">Profilim</NuxtLink>
    <NuxtLink to="/hesabim/siparisler">Siparişlerim</NuxtLink>
    <NuxtLink to="/hesabim/adresler">Adreslerim</NuxtLink>
    <NuxtLink to="/hesabim/favoriler">Favorilerim</NuxtLink>
    <NuxtLink to="/hesabim/yorumlar">Yorumlarım</NuxtLink>
  </nav>
</template>

<style scoped>
.account-nav {
  display: grid;
  gap: 8px;
  align-content: start;
}
.account-nav a {
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
}
.account-nav a.router-link-active {
  border-color: #101010;
  font-weight: 700;
}
</style>
