<script setup lang="ts">
import { X, Minus, Plus } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '@/stores/cart'
import { formatUSD } from '@/utils/format/currency'
import type { CartItem } from '@/types'

const props = defineProps<{ item: CartItem; compact?: boolean }>()

const { t } = useI18n()
const cartStore = useCartStore()
</script>

<template>
  <div
    class="flex gap-3 py-3"
    :class="props.compact ? '' : 'border-b border-border last:border-b-0'"
  >
    <img
      :src="item.image"
      :alt="item.name"
      class="h-16 w-16 shrink-0 rounded-md border border-border object-cover"
    />
    <div class="flex flex-1 flex-col gap-1">
      <div class="flex items-start justify-between gap-2">
        <div>
          <RouterLink
            :to="{ name: 'product-detail', params: { slug: item.slug } }"
            class="text-sm font-medium text-text-primary hover:text-brand-primary"
          >
            {{ item.name }}
          </RouterLink>
          <p class="text-xs text-text-muted">{{ item.variantLabel }}</p>
        </div>
        <button
          type="button"
          class="text-text-muted hover:text-danger"
          :aria-label="t('cart.remove')"
          @click="cartStore.removeItem(item.variantId)"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2 rounded-md border border-border-strong">
          <button
            type="button"
            class="p-1.5 text-text-muted hover:text-text-primary"
            :aria-label="t('common.decreaseQuantity')"
            @click="cartStore.updateQuantity(item.variantId, item.quantity - 1)"
          >
            <Minus class="h-3.5 w-3.5" />
          </button>
          <span class="min-w-4 text-center text-sm">{{ item.quantity }}</span>
          <button
            type="button"
            class="p-1.5 text-text-muted hover:text-text-primary"
            :aria-label="t('common.increaseQuantity')"
            @click="cartStore.updateQuantity(item.variantId, item.quantity + 1)"
          >
            <Plus class="h-3.5 w-3.5" />
          </button>
        </div>
        <span class="text-sm font-semibold text-text-primary">
          {{ formatUSD(item.unitPrice * item.quantity) }}
        </span>
      </div>
    </div>
  </div>
</template>
