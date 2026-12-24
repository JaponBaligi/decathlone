<script setup lang="ts">
import type { CmsPage } from '~/types'

const props = defineProps<{ slug: string; initial?: CmsPage | null }>()
const page = ref<CmsPage | null>(props.initial || null)
const error = ref('')
const loading = ref(!props.initial)

async function load() {
  loading.value = true
  try {
    error.value = ''
    const { api } = useApi()
    page.value = await api<CmsPage>(`/cms/${props.slug}`)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Sayfa yüklenemedi.'
    page.value = null
  } finally {
    loading.value = false
  }
}

watch(
  () => props.slug,
  () => {
    if (props.initial && props.initial.slug === props.slug) {
      page.value = props.initial
      loading.value = false
      return
    }
    load()
  },
  { immediate: true },
)
</script>

<template>
  <div class="container page">
    <PageState :loading="loading" :error="error" :empty="!loading && !error && !page" empty-title="Sayfa bulunamadı">
      <article v-if="page" class="card">
        <h1>{{ page.title }}</h1>
        <p>{{ page.body }}</p>
      </article>
    </PageState>
  </div>
</template>

<style scoped>
.page {
  padding-block: var(--space-5);
}
.card {
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-5);
  max-width: 760px;
}
</style>
