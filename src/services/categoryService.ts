import { categories } from '@/data/categories'
import type { Category } from '@/types'

const MOCK_DELAY_MS = 200

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), MOCK_DELAY_MS))
}

export function getCategories(): Promise<Category[]> {
  return delay(categories)
}

export function getCategoryBySlug(slug: string): Promise<Category | null> {
  return delay(categories.find((category) => category.slug === slug) ?? null)
}
