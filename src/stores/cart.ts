import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { CartItem } from '@/types'

const STORAGE_KEY = 'rare-plant-cart'

const COUPONS: Record<string, number> = {
  PLANT10: 0.1,
  RARE15: 0.15,
}

function loadCartFromStorage(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CartItem[]) : []
  } catch {
    return []
  }
}

function saveCartToStorage(items: CartItem[]) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>(loadCartFromStorage())
  const couponCode = ref<string | null>(null)

  watch(items, (value) => saveCartToStorage(value), { deep: true })

  const itemCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
  )

  const discountRate = computed(() => (couponCode.value ? (COUPONS[couponCode.value] ?? 0) : 0))
  const discountAmount = computed(() => subtotal.value * discountRate.value)
  const isEmpty = computed(() => items.value.length === 0)

  function addItem(newItem: CartItem) {
    const existing = items.value.find((item) => item.variantId === newItem.variantId)
    if (existing) {
      existing.quantity += newItem.quantity
    } else {
      items.value.push({ ...newItem })
    }
  }

  function updateQuantity(variantId: string, quantity: number) {
    const item = items.value.find((entry) => entry.variantId === variantId)
    if (!item) return
    if (quantity <= 0) {
      removeItem(variantId)
      return
    }
    item.quantity = quantity
  }

  function removeItem(variantId: string) {
    items.value = items.value.filter((item) => item.variantId !== variantId)
  }

  function clearCart() {
    items.value = []
    couponCode.value = null
  }

  function applyCoupon(code: string): boolean {
    const normalized = code.trim().toUpperCase()
    if (COUPONS[normalized]) {
      couponCode.value = normalized
      return true
    }
    return false
  }

  function removeCoupon() {
    couponCode.value = null
  }

  return {
    items,
    couponCode,
    itemCount,
    subtotal,
    discountRate,
    discountAmount,
    isEmpty,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    applyCoupon,
    removeCoupon,
  }
})
