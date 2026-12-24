<template>
  <div class="auth-layout">
    <header class="auth-layout__bar">
      <BaseLogo />
    </header>
    <main class="auth-layout__main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  background: #f5f4f5;
}
.auth-layout__bar {
  display: flex;
  justify-content: center;
  padding: 24px 16px;
  background: #fff;
  border-bottom: 1px solid var(--color-border);
}
.auth-layout__main {
  padding: 32px 16px;
}
</style>
