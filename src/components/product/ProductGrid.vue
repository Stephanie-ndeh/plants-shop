<script setup lang="ts">
import ProductCard from './ProductCard.vue'
import type { Product } from '@/types'

withDefaults(
  defineProps<{
    products: Product[]
    loading?: boolean
    skeletonCount?: number
  }>(),
  { skeletonCount: 8 },
)
</script>

<template>
  <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
    <template v-if="loading">
      <ProductCard v-for="n in skeletonCount" :key="n" loading />
    </template>
    <ProductCard v-for="product in products" v-else :key="product.id" :product="product" />
  </div>
</template>
