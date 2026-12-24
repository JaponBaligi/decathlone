<script setup lang="ts">
import BaseButton from '~/components/atoms/BaseButton.vue'

const cards = [
  {
    title: 'Çantalar',
    to: '/tum-sporlar',
    image:
      '/images/home/discover-bags.jpg',
  },
  {
    title: 'Çoraplar',
    to: '/arama?q=çorap',
    image:
      '/images/home/discover-socks.jpg',
  },
  {
    title: 'Şemsiyeler',
    to: '/arama?q=şemsiye',
    image:
      '/images/home/discover-umbrella.jpg',
  },
  {
    title: 'Termoslar & Mataralar',
    to: '/arama?q=termos',
    image:
      '/images/home/discover-bottle.jpg',
  },
]
</script>

<template>
  <section class="discover" aria-label="Daha Fazlasını Keşfedin">
    <h2 class="discover__title">Daha Fazlasını Keşfedin</h2>
    <div class="discover__grid">
      <article v-for="card in cards" :key="card.title" class="discover__card">
        <img :src="card.image" :alt="card.title" loading="lazy" />
        <div class="discover__overlay">
          <h3 class="discover__card-title">{{ card.title }}</h3>
          <div class="discover__cta">
            <NuxtLink :to="card.to">
              <BaseButton variant="pill-light">Keşfet!</BaseButton>
            </NuxtLink>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.discover__title {
  margin: 0 0 32px;
  font-family: var(--font-sans);
  font-size: 32px;
  font-weight: 600;
  line-height: 38px;
  letter-spacing: 0;
  font-variation-settings: 'opsz' 30;
}
.discover__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
}
.discover__card {
  position: relative;
  overflow: hidden;
  background: #f5f4f5;
  aspect-ratio: 5 / 4;
}
.discover__card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.discover__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 16px;
  padding: 80px 24px 24px;
  background: linear-gradient(rgba(0, 0, 0, 0) 0, rgba(0, 0, 0, 0.54) 100px);
  pointer-events: none;
}
.discover__card-title {
  margin: 0;
  color: #fff;
  font-family: var(--font-sans);
  font-size: 24px;
  font-weight: 600;
  line-height: 30px;
  font-variation-settings: 'opsz' 24;
}
.discover__cta {
  pointer-events: auto;
}

@media (max-width: 1100px) {
  .discover__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 600px) {
  .discover__title {
    font-size: 26px;
    line-height: 32px;
  }
  .discover__grid {
    grid-template-columns: 1fr;
  }
}
</style>
