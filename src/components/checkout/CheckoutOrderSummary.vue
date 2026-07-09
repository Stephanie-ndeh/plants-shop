<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useCartStore } from '@/stores/cart'
import { formatUSD } from '@/utils/format/currency'
import type { ShippingMethod } from '@/types'

defineProps<{ shippingRate: number; shippingMethod: ShippingMethod | null }>()

const { t } = useI18n()
const cartStore = useCartStore()
</script>

<template>
  <div class="rounded-lg border border-border bg-surface-alt p-5">
    <h3 class="mb-4 font-heading text-base font-semibold text-text-primary">
      {{ t('checkout.orderSummary') }}
    </h3>

    <ul class="mb-4 flex flex-col gap-3">
      <li v-for="item in cartStore.items" :key="item.variantId" class="flex items-center gap-3">
        <img
          :src="item.image"
          :alt="item.name"
          class="h-12 w-12 rounded-md border border-border object-cover"
        />
        <div class="flex-1 text-sm">
          <p class="font-medium text-text-primary">{{ item.name }}</p>
          <p class="text-xs text-text-muted">{{ item.variantLabel }} × {{ item.quantity }}</p>
        </div>
        <span class="text-sm font-medium text-text-primary">
          {{ formatUSD(item.unitPrice * item.quantity) }}
        </span>
      </li>
    </ul>

    <div class="flex flex-col gap-2 border-t border-border pt-4 text-sm">
      <div class="flex justify-between text-text-muted">
        <span>{{ t('cart.subtotal') }}</span>
        <span class="text-text-primary">{{ formatUSD(cartStore.subtotal) }}</span>
      </div>
      <div v-if="cartStore.discountAmount > 0" class="flex justify-between text-text-muted">
        <span>{{ t('cart.discount') }}</span>
        <span class="text-success">−{{ formatUSD(cartStore.discountAmount) }}</span>
      </div>
      <div class="flex justify-between text-text-muted">
        <span>{{ t('checkout.shipping') }}</span>
        <span class="text-text-primary">{{
          shippingMethod ? formatUSD(shippingRate) : t('checkout.shippingPending')
        }}</span>
      </div>
      <div
        class="mt-2 flex justify-between border-t border-border pt-3 font-heading text-base font-semibold text-text-primary"
      >
        <span>{{ t('checkout.total') }}</span>
        <span>{{
          formatUSD(Math.max(0, cartStore.subtotal - cartStore.discountAmount + shippingRate))
        }}</span>
      </div>
    </div>
  </div>
</template>
