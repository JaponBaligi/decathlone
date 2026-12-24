<script setup lang="ts">
import type { HomeResponse } from '~/types'

const props = defineProps<{
  home?: HomeResponse | null
  errorMessage?: string
}>()

const popularSection = computed(() => props.home?.sections?.find((s) => s.id === 'popular') || null)
const featuredSection = computed(() => props.home?.sections?.find((s) => s.id === 'featured') || null)
const layeredSection = computed(() => props.home?.sections?.find((s) => s.id === 'layered') || null)

const assets = {
  heroMain: '/images/home/hero-main.jpg',
  heroDeals: '/images/home/hero-deals.jpg',
  heroWinter: '/images/home/hero-winter.jpg',
  highlightWinter: '/images/home/highlight-winter.jpg',
  highlightRain: '/images/home/highlight-rain.jpg',
  highlightNewYear: '/images/home/highlight-newyear.jpg',
  layeredMedia: '/images/home/layered.jpg',
}
</script>

<template>
  <div class="home">
    <section v-if="home" class="campaign container">
      <article class="card card--main">
        <img :src="assets.heroMain" alt="Kayak ve snowboard sezonu" />
        <NuxtLink to="/spor/kayak" class="card__hit" aria-label="Kayak ve snowboard sezonu" />
        <div class="card__overlay">
          <h2 class="card__title">Kayak &amp; Snowboard<br />Sezonu Başladı!</h2>
          <div class="card__ctas">
            <NuxtLink to="/spor/kayak"><BaseButton variant="pill-light">Kayak</BaseButton></NuxtLink>
            <NuxtLink to="/tum-urunler/kis-urunleri"><BaseButton variant="pill-light">Kış Ürünleri</BaseButton></NuxtLink>
            <NuxtLink to="/tum-urunler/montlar"><BaseButton variant="pill-light">Montlar</BaseButton></NuxtLink>
          </div>
        </div>
      </article>

      <article class="card card--side">
        <img :src="assets.heroDeals" alt="Termal giyim ve içlikler" />
        <NuxtLink to="/tum-urunler/iclikler" class="card__hit" aria-label="Termal giyim ve içlikler" />
        <div class="card__overlay">
          <div class="card__ctas">
            <NuxtLink to="/tum-urunler/iclikler">
              <BaseButton variant="pill-light">Termal Giyim</BaseButton>
            </NuxtLink>
            <NuxtLink to="/arama?q=içlik"><BaseButton variant="pill-light">İçlikler</BaseButton></NuxtLink>
          </div>
        </div>
      </article>

      <article class="card card--side">
        <img :src="assets.heroWinter" alt="Kış aksesuarları" />
        <NuxtLink to="/arama?q=bere" class="card__hit" aria-label="Kış aksesuarları" />
        <div class="card__overlay">
          <h2 class="card__title">Kış Aksesuarları</h2>
          <div class="card__ctas">
            <NuxtLink to="/arama?q=bere"><BaseButton variant="pill-light">Bereler</BaseButton></NuxtLink>
            <NuxtLink to="/arama?q=eldiven"><BaseButton variant="pill-light">Eldivenler</BaseButton></NuxtLink>
          </div>
        </div>
      </article>
    </section>

    <div v-if="errorMessage" class="container">
      <PageState :error="errorMessage" />
    </div>
    <div v-else-if="!home" class="container">
      <PageState loading />
    </div>

    <section v-if="home" class="container highlights">
      <h2>Haftanın Öne Çıkanları</h2>
      <div class="highlights__grid">
        <article class="promo">
          <img :src="assets.highlightWinter" alt="Yeni yıl yeni kararlar" />
          <NuxtLink to="/tum-urunler" class="promo__hit" aria-label="Yeni yıl yeni kararlar" />
          <div class="promo__overlay">
            <h3 class="promo__title">Yeni Yıl Yeni Kararlar</h3>
            <div class="promo__ctas">
              <NuxtLink to="/tum-urunler"><BaseButton variant="pill-light">Keşfet!</BaseButton></NuxtLink>
              <NuxtLink to="/sayfa/member-avantajlari">
                <BaseButton variant="pill-light">Decathlon Member</BaseButton>
              </NuxtLink>
            </div>
          </div>
        </article>
        <article class="promo">
          <img :src="assets.highlightRain" alt="Yağmurlu havalara hazırlan" />
          <NuxtLink to="/tum-urunler/su-gecirmezler" class="promo__hit" aria-label="Yağmurlu havalara hazırlan" />
          <div class="promo__overlay">
            <h3 class="promo__title">Yağmurlu Havalara Hazırlan</h3>
            <div class="promo__ctas">
              <NuxtLink to="/tum-urunler/su-gecirmezler">
                <BaseButton variant="pill-light">Su Geçirmezler</BaseButton>
              </NuxtLink>
              <NuxtLink to="/tum-urunler/yagmurluklar">
                <BaseButton variant="pill-light">Yağmurluklar</BaseButton>
              </NuxtLink>
            </div>
          </div>
        </article>
        <article class="promo">
          <img :src="assets.highlightNewYear" alt="Koşmaya hazır mısın" />
          <NuxtLink to="/spor/kosu" class="promo__hit" aria-label="Koşmaya hazır mısın" />
          <div class="promo__overlay">
            <h3 class="promo__title">Koşmaya Hazır Mısın?</h3>
            <div class="promo__ctas">
              <NuxtLink to="/spor/kosu"><BaseButton variant="pill-light">Koşu</BaseButton></NuxtLink>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section v-if="popularSection" class="container popular">
      <ProductCarousel :title="popularSection.title" :products="popularSection.products" />
    </section>

    <div class="container promo-spot">
      <HomePromoBanner />
    </div>

    <div class="container sports-spot">
      <PopularSports />
    </div>

    <section v-if="featuredSection" class="container featured">
      <ProductCarousel :title="featuredSection.title" :products="featuredSection.products" />
    </section>

    <div v-if="layeredSection" class="layered-spot">
      <ShoppableMediaTile
        title="Termal Giyim & İçlikler"
        subtitle="Katmanlı giyimin vazgeçilmez parçası!"
        :media-url="assets.layeredMedia"
        media-alt="Termal giyim"
        :products="layeredSection.products"
        cta-label="İçlikleri incele!"
        cta-to="/arama?q=içlik"
      />
    </div>

    <div class="container app-spot">
      <MobileAppBanner />
    </div>

    <div class="container discover-spot">
      <DiscoverMoreGrid />
    </div>

    <div class="services-spot">
      <ServicesShelf />
    </div>
  </div>
</template>

<style scoped>
.home {
  padding-bottom: 0;
}
.campaign {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 16px;
  padding-block: 24px;
}
.card {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  min-height: 220px;
  background: #f5f4f5;
}
.card--main {
  grid-row: 1 / span 2;
  min-height: 460px;
}
.card img,
.promo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.card__hit,
.promo__hit {
  position: absolute;
  inset: 0;
}
.card__overlay,
.promo__overlay {
  position: absolute;
  left: 16px;
  bottom: 16px;
  z-index: 1;
}
.card__title,
.promo__title {
  color: #fff;
  margin: 0 0 12px;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.45);
}
.card__ctas,
.promo__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.highlights,
.popular,
.featured,
.promo-spot,
.sports-spot,
.app-spot,
.discover-spot {
  padding-block: 24px;
}
.highlights h2 {
  margin-bottom: 16px;
}
.highlights__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.promo {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  min-height: 240px;
  background: #f5f4f5;
}
@media (max-width: 1024px) {
  .campaign {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto;
  }
  .card--main {
    grid-column: 1 / -1;
    grid-row: auto;
    min-height: 320px;
  }
}
@media (max-width: 900px) {
  .campaign,
  .highlights__grid {
    grid-template-columns: 1fr;
  }
  .card--main {
    min-height: 280px;
  }
}
</style>
