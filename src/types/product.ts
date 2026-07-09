export interface ProductVariant {
  id: string
  label: string
  price: number
}

export interface Product {
  id: string
  slug: string
  name: string
  categorySlug: string
  images: string[]
  variants: ProductVariant[]
  rating: number
  reviewCount: number
  sku: string
  tags: string[]
  shortDescription: string
  description: string
  additionalInfo: string
  isFeatured: boolean
  isLimitedAvailability: boolean
  createdAt: string
  popularity: number
}

export function priceRange(product: Pick<Product, 'variants'>): { min: number; max: number } {
  const prices = product.variants.map((variant) => variant.price)
  return { min: Math.min(...prices), max: Math.max(...prices) }
}
