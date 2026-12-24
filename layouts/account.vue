<template>
  <div class="layout">
    <SiteHeader />
    <main class="account-layout container">
      <AccountNav />
      <section class="account-layout__content">
        <slot />
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.account-layout {
  flex: 1;
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 32px;
  padding-block: 32px 64px;
}
@media (max-width: 1024px) {
  .account-layout {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
