import type { CartItem } from './cart'

export type PaymentMethod = 'card' | 'paypal' | 'crypto'

export type ShippingMethod = 'standard' | 'express'

export interface BillingShippingDetails {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zip: string
  country: string
}

export interface Order {
  id: string
  items: CartItem[]
  billing: BillingShippingDetails
  shippingMethod: ShippingMethod
  paymentMethod: PaymentMethod
  subtotal: number
  shipping: number
  discount: number
  total: number
  createdAt: string
}
