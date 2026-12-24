<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const { api } = useApi()
const { data, error } = await useAsyncData(() => `campaign-${slug.value}`, () =>
  api<{ slug: string; title: string; description: string; to: string }>(`/catalog/campaigns/${slug.value}`),
)
if (error.value || !data.value) setResponseStatus(404)

usePageSeo({
  title: () => data.value?.title || 'Kampanya',
  description: () => data.value?.description || 'Kampanya detayı.',
})
</script>

<template>
  <section class="container page">
    <PageState :error="error?.message" :empty="!data" empty-title="Kampanya bulunamadı">
      <h1>{{ data?.title || slug }}</h1>
      <p>{{ data?.description }}</p>
      <NuxtLink :to="data?.to || '/deals'"><BaseButton>Ürünleri incele</BaseButton></NuxtLink>
    </PageState>
  </section>
</template>

<style scoped>
.page {
  padding-block: 32px 64px;
}
</style>
