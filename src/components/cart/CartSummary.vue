<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useCartStore } from '@/stores/cart'
import { Button } from '@/components/ui/button'
import { formatUSD } from '@/utils/format/currency'

const { t } = useI18n()
const cartStore = useCartStore()
</script>

<template>
  <div class="rounded-lg border border-border bg-surface-alt p-5">
    <h3 class="mb-4 font-heading text-base font-semibold text-text-primary">
      {{ t('cart.totalsTitle') }}
    </h3>

    <div class="flex flex-col gap-2 text-sm">
      <div class="flex justify-between text-text-muted">
        <span>{{ t('cart.subtotal') }}</span>
        <span class="text-text-primary">{{ formatUSD(cartStore.subtotal) }}</span>
      </div>
      <div v-if="cartStore.discountAmount > 0" class="flex justify-between text-text-muted">
        <span>{{ t('cart.discount') }}</span>
        <span class="text-success">−{{ formatUSD(cartStore.discountAmount) }}</span>
      </div>
      <div class="flex justify-between text-text-muted">
        <span>{{ t('cart.shipping') }}</span>
        <span class="text-text-primary">{{ t('cart.shippingCalculatedAtCheckout') }}</span>
      </div>
    </div>

    <div class="my-4 h-px bg-border" />

    <div class="mb-5 flex justify-between font-heading text-base font-semibold text-text-primary">
      <span>{{ t('cart.total') }}</span>
      <span>{{ formatUSD(Math.max(0, cartStore.subtotal - cartStore.discountAmount)) }}</span>
    </div>

    <Button as-child class="w-full">
      <RouterLink :to="{ name: 'checkout' }">{{ t('cart.checkoutCta') }}</RouterLink>
    </Button>
  </div>
</template>
