<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useCartStore } from '@/stores/cart'
import { useToast } from '@/composables/useToast'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import StarRating from '@/components/review/StarRating.vue'
import { formatUSD } from '@/utils/format/currency'
import { priceRange, type Product } from '@/types'

const props = defineProps<{ product?: Product; loading?: boolean }>()

const { t } = useI18n()
const cartStore = useCartStore()
const { toast } = useToast()

function quickAdd() {
  if (!props.product) return
  const variant = props.product.variants[0]
  cartStore.addItem({
    productId: props.product.id,
    variantId: variant.id,
    slug: props.product.slug,
    name: props.product.name,
    image: props.product.images[0],
    variantLabel: variant.label,
    unitPrice: variant.price,
    quantity: 1,
  })
  toast(t('product.addedToCart'))
}
</script>

<template>
  <div v-if="loading || !product" class="flex flex-col gap-3">
    <div class="skeleton aspect-square w-full" />
    <div class="skeleton h-4 w-3/4" />
    <div class="skeleton h-4 w-1/2" />
  </div>

  <div
    v-else
    class="group hover-lift flex flex-col rounded-lg border border-border bg-surface-alt p-3"
  >
    <RouterLink
      :to="{ name: 'product-detail', params: { slug: product.slug } }"
      class="zoom-image relative mb-3 block aspect-square overflow-hidden rounded-md bg-surface-sunken"
    >
      <img
        :src="product.images[0]"
        :alt="product.name"
        class="h-full w-full object-cover"
        loading="lazy"
      />
      <Badge v-if="product.isLimitedAvailability" variant="accent" class="absolute left-2 top-2">
        Limited
      </Badge>
    </RouterLink>

    <RouterLink
      :to="{ name: 'product-detail', params: { slug: product.slug } }"
      class="font-heading text-sm font-semibold text-text-primary hover:text-brand-primary"
    >
      {{ product.name }}
    </RouterLink>

    <StarRating :rating="product.rating" class="my-1.5" />

    <div class="mt-auto flex flex-col gap-2 pt-2">
      <span class="text-sm font-semibold text-text-primary">
        {{ formatUSD(priceRange(product).min) }}
        <template v-if="priceRange(product).min !== priceRange(product).max">
          – {{ formatUSD(priceRange(product).max) }}
        </template>
      </span>
      <Button size="sm" variant="outline" class="w-full" @click="quickAdd">
        {{ t('product.addToCart') }}
      </Button>
    </div>
  </div>
</template>
