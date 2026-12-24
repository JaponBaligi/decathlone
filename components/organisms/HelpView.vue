<script setup lang="ts">
import type { CmsIndex } from '~/types'

defineProps<{
  index?: CmsIndex | null
  errorMessage?: string
}>()

const sectionLabels: Record<string, string> = {
  hakkimizda: 'Hakkımızda',
  hizmetler: 'Hizmetler',
  siparis: 'Sipariş',
  yasal: 'Yasal',
}
</script>

<template>
  <div class="container page">
    <h1>Yardım</h1>
    <p>Sipariş, teslimat, iade ve hesap konularında yardım içerikleri.</p>
    <PageState :error="errorMessage" :empty="!index" empty-title="Yardım içerikleri yüklenemedi.">
      <div class="grid">
        <section v-for="(pages, section) in index" :key="section" class="card">
          <h2>{{ sectionLabels[section] || section }}</h2>
          <ul>
            <li v-for="page in pages" :key="page.slug">
              <NuxtLink :to="page.slug === 'bize-ulasin' ? '/iletisim' : `/sayfa/${page.slug}`">
                {{ page.title }}
              </NuxtLink>
            </li>
          </ul>
        </section>
        <section class="card">
          <h2>Hızlı bağlantılar</h2>
          <ul>
            <li><NuxtLink to="/sss">SSS</NuxtLink></li>
            <li><NuxtLink to="/iletisim">İletişim formu</NuxtLink></li>
            <li><NuxtLink to="/iade">İade ve değişim</NuxtLink></li>
            <li><NuxtLink to="/magazalar">Mağazalar</NuxtLink></li>
          </ul>
        </section>
      </div>
    </PageState>
  </div>
</template>

<style scoped>
.page {
  padding-block: var(--space-5) 64px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.card {
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-4);
}
.card ul {
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 8px;
}
@media (max-width: 800px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
