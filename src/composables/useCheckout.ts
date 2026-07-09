import { reactive, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { placeOrder as placeOrderRequest } from '@/services/orderService'
import type { BillingShippingDetails, Order, PaymentMethod, ShippingMethod } from '@/types'

interface CheckoutState {
  isLoading: boolean
  error: string | null
  billing: BillingShippingDetails
  shippingMethod: ShippingMethod | null
  shippingRate: number
  paymentMethod: PaymentMethod | null
  order: Order | null
}

export const SHIPPING_RATES: Record<ShippingMethod, number> = {
  standard: 15,
  express: 25,
}

export function useCheckout() {
  const router = useRouter()
  const cartStore = useCartStore()

  const state = reactive<CheckoutState>({
    isLoading: false,
    error: null,
    billing: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zip: '',
      country: '',
    },
    shippingMethod: null,
    shippingRate: 0,
    paymentMethod: null,
    order: null,
  })

  watch(
    () => state.shippingMethod,
    (method) => {
      state.shippingRate = method ? SHIPPING_RATES[method] : 0
    },
  )

  async function placeOrder() {
    if (!state.shippingMethod || !state.paymentMethod) return
    state.isLoading = true
    state.error = null
    try {
      const total = Math.max(
        0,
        cartStore.subtotal - cartStore.discountAmount + state.shippingRate,
      )
      const order = await placeOrderRequest({
        items: cartStore.items,
        billing: state.billing,
        shippingMethod: state.shippingMethod,
        paymentMethod: state.paymentMethod,
        subtotal: cartStore.subtotal,
        shipping: state.shippingRate,
        discount: cartStore.discountAmount,
        total,
      })
      state.order = order
      cartStore.clearCart()
      router.push({ name: 'order-confirmation', query: { order: order.id } })
    } catch {
      state.error = 'Something went wrong placing your order. Please try again.'
    } finally {
      state.isLoading = false
    }
  }

  return { state, placeOrder }
}
