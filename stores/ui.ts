import { defineStore } from 'pinia'
import type { ToastMessage } from '~/types'

export const useUiStore = defineStore('ui', {
  state: () => ({
    miniCartOpen: false,
    mobileMenuOpen: false,
    filterPanelOpen: false,
    loginModalOpen: false,
    addressModalOpen: false,
    quickViewSlug: null as string | null,
    toasts: [] as ToastMessage[],
  }),
  actions: {
    toast(text: string, tone: ToastMessage['tone'] = 'info') {
      const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
      this.toasts.push({ id, text, tone })
      if (import.meta.client) {
        window.setTimeout(() => {
          this.toasts = this.toasts.filter((t) => t.id !== id)
        }, 2800)
      }
    },
    openMiniCart() {
      this.miniCartOpen = true
    },
    closeMiniCart() {
      this.miniCartOpen = false
    },
  },
})
