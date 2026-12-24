<template>
  <div class="checkout-layout">
    <header class="checkout-layout__bar container">
      <BaseLogo />
      <ol class="checkout-layout__steps">
        <li>Sepet</li>
        <li>Teslimat</li>
        <li>Ödeme</li>
      </ol>
    </header>
    <main class="checkout-layout__main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.checkout-layout {
  min-height: 100vh;
  background: #fff;
}
.checkout-layout__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 20px 0;
  border-bottom: 1px solid var(--color-border);
}
.checkout-layout__steps {
  display: flex;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 14px;
  font-weight: 600;
}
.checkout-layout__main {
  padding-block: 24px 48px;
}
</style>
