import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getCategories } from '@/services/categoryService'
import { getProducts } from '@/services/productService'
import type { Category, Product } from '@/types'

export const useProductsStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const categories = ref<Category[]>([])
  const isLoading = ref(false)
  let initialized = false

  async function init() {
    if (initialized) return
    initialized = true
    isLoading.value = true
    const [productList, categoryList] = await Promise.all([getProducts(), getCategories()])
    products.value = productList
    categories.value = categoryList
    isLoading.value = false
  }

  function getProductBySlug(slug: string): Product | undefined {
    return products.value.find((product) => product.slug === slug)
  }

  return { products, categories, isLoading, init, getProductBySlug }
})
