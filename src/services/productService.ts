import { products } from '@/data/products'
import { reviews } from '@/data/reviews'
import type { Product, Review } from '@/types'

const MOCK_DELAY_MS = 250

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), MOCK_DELAY_MS))
}

export function getProducts(): Promise<Product[]> {
  return delay(products)
}

export function getProductBySlug(slug: string): Promise<Product | null> {
  return delay(products.find((product) => product.slug === slug) ?? null)
}

export function getFeaturedProducts(limit = 4): Promise<Product[]> {
  return delay(products.filter((product) => product.isFeatured).slice(0, limit))
}

export function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const related = products
    .filter((item) => item.id !== product.id && item.categorySlug === product.categorySlug)
    .slice(0, limit)
  return delay(related)
}

export function getReviewsForProduct(productId: string): Promise<Review[]> {
  return delay(reviews.filter((review) => review.productId === productId))
}
