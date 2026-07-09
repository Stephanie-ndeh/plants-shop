<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import ProductGrid from '@/components/product/ProductGrid.vue'
import { Button } from '@/components/ui/button'
import { useFadeUp } from '@/composables/useFadeUp'
import type { Product } from '@/types'

defineProps<{ products: Product[]; loading?: boolean }>()

const { t } = useI18n()

const sectionEl = ref<HTMLElement | null>(null)
useFadeUp(sectionEl)
</script>

<template>
  <section ref="sectionEl" class="fade-up bg-surface-sunken">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 class="mb-8 text-center font-heading text-2xl font-semibold text-text-primary">
        {{ t('home.featuredTitle') }}
      </h2>
      <ProductGrid :products="products" :loading="loading" :skeleton-count="4" />
      <div class="mt-8 text-center">
        <Button as-child variant="outline">
          <RouterLink :to="{ name: 'shop' }">{{ t('home.featuredCta') }}</RouterLink>
        </Button>
      </div>
    </div>
  </section>
</template>
