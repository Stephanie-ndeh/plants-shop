<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import ProductCard from './ProductCard.vue'
import type { Product } from '@/types'

defineProps<{ products: Product[] }>()

const { t } = useI18n()
</script>

<template>
  <section v-if="products.length" class="mt-16">
    <h2 class="mb-6 font-heading text-xl font-semibold text-text-primary">
      {{ t('product.relatedTitle') }}
    </h2>
    <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
  </section>
</template>
