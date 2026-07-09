import { computed, reactive, watch, type Ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Product } from '@/types'
import { priceRange } from '@/types'

export type SortOption =
  | 'default'
  | 'popularity'
  | 'rating'
  | 'latest'
  | 'price-asc'
  | 'price-desc'

const PAGE_SIZE = 12

export function useProductFilters(allProducts: Ref<Product[]>) {
  const route = useRoute()
  const router = useRouter()

  const filters = reactive({
    minPrice: (route.query.minPrice as string) ?? '',
    maxPrice: (route.query.maxPrice as string) ?? '',
    sort: (route.query.sort as SortOption) ?? 'default',
    page: Number(route.query.page ?? 1),
  })

  watch(
    () => route.params.categorySlug,
    () => {
      filters.page = 1
    },
  )

  watch(filters, () => {
    router.replace({
      query: {
        ...route.query,
        minPrice: filters.minPrice || undefined,
        maxPrice: filters.maxPrice || undefined,
        sort: filters.sort === 'default' ? undefined : filters.sort,
        page: filters.page > 1 ? String(filters.page) : undefined,
      },
    })
  })

  const categorySlug = computed(() => route.params.categorySlug as string | undefined)

  const filteredProducts = computed(() => {
    let result = allProducts.value

    if (categorySlug.value) {
      result = result.filter((product) => product.categorySlug === categorySlug.value)
    }

    const min = filters.minPrice ? Number(filters.minPrice) : undefined
    const max = filters.maxPrice ? Number(filters.maxPrice) : undefined
    if (min !== undefined || max !== undefined) {
      result = result.filter((product) => {
        const { min: pMin, max: pMax } = priceRange(product)
        if (min !== undefined && pMax < min) return false
        if (max !== undefined && pMin > max) return false
        return true
      })
    }

    const sorted = [...result]
    switch (filters.sort) {
      case 'popularity':
        sorted.sort((a, b) => b.popularity - a.popularity)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      case 'latest':
        sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'price-asc':
        sorted.sort((a, b) => priceRange(a).min - priceRange(b).min)
        break
      case 'price-desc':
        sorted.sort((a, b) => priceRange(b).min - priceRange(a).min)
        break
      default:
        break
    }

    return sorted
  })

  const total = computed(() => filteredProducts.value.length)
  const pageCount = computed(() => Math.max(1, Math.ceil(total.value / PAGE_SIZE)))

  const pagedProducts = computed(() => {
    const start = (filters.page - 1) * PAGE_SIZE
    return filteredProducts.value.slice(start, start + PAGE_SIZE)
  })

  function setPage(page: number) {
    filters.page = Math.min(Math.max(1, page), pageCount.value)
  }

  function clearFilters() {
    filters.minPrice = ''
    filters.maxPrice = ''
    filters.sort = 'default'
    filters.page = 1
  }

  return {
    filters,
    categorySlug,
    filteredProducts,
    pagedProducts,
    total,
    pageCount,
    pageSize: PAGE_SIZE,
    setPage,
    clearFilters,
  }
}
