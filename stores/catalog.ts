import { defineStore } from 'pinia'
import type { Category, Sport } from '~/types'

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    categories: [] as Category[],
    sports: [] as Sport[],
    cmsNav: null as Record<string, Array<{ slug: string; title: string }>> | null,
  }),
  actions: {
    async loadNav() {
      const { api } = useApi()
      const [categories, sports, cmsNav] = await Promise.all([
        api<Category[]>('/catalog/categories'),
        api<Sport[]>('/catalog/sports'),
        api<Record<string, Array<{ slug: string; title: string }>>>('/cms'),
      ])
      this.categories = categories
      this.sports = sports
      this.cmsNav = cmsNav
    },
  },
})
