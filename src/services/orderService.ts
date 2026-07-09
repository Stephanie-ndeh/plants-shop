import type {
  BillingShippingDetails,
  CartItem,
  Order,
  PaymentMethod,
  ShippingMethod,
} from '@/types'

export interface PlaceOrderPayload {
  items: CartItem[]
  billing: BillingShippingDetails
  shippingMethod: ShippingMethod
  paymentMethod: PaymentMethod
  subtotal: number
  shipping: number
  discount: number
  total: number
}

export async function placeOrder(payload: PlaceOrderPayload): Promise<Order> {
  const response = await fetch('/api/place-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error('Failed to place order')
  }

  return (await response.json()) as Order
}
