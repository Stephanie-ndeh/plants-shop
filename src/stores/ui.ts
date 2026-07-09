import { ref } from 'vue'
import { defineStore } from 'pinia'

export interface Toast {
  id: string
  message: string
  variant: 'success' | 'error' | 'info'
}

export const useUiStore = defineStore('ui', () => {
  const isMobileMenuOpen = ref(false)
  const isCartDrawerOpen = ref(false)
  const toasts = ref<Toast[]>([])

  function toggleMobileMenu(value?: boolean) {
    isMobileMenuOpen.value = value ?? !isMobileMenuOpen.value
  }

  function toggleCartDrawer(value?: boolean) {
    isCartDrawerOpen.value = value ?? !isCartDrawerOpen.value
  }

  function addToast(message: string, variant: Toast['variant'] = 'success') {
    const id = crypto.randomUUID()
    toasts.value.push({ id, message, variant })
    setTimeout(() => removeToast(id), 3000)
  }

  function removeToast(id: string) {
    toasts.value = toasts.value.filter((toast) => toast.id !== id)
  }

  return {
    isMobileMenuOpen,
    isCartDrawerOpen,
    toasts,
    toggleMobileMenu,
    toggleCartDrawer,
    addToast,
    removeToast,
  }
})
