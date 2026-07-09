<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Trash2 } from 'lucide-vue-next'
import { useCartStore } from '@/stores/cart'
import { useToast } from '@/composables/useToast'
import { Button } from '@/components/ui/button'
import CartLineItem from '@/components/cart/CartLineItem.vue'
import CartSummary from '@/components/cart/CartSummary.vue'
import DiscountCodeInput from '@/components/cart/DiscountCodeInput.vue'
import EmptyCartState from '@/components/cart/EmptyCartState.vue'

const { t } = useI18n()
const cartStore = useCartStore()
const { toast } = useToast()

function clearCart() {
  cartStore.clearCart()
  toast(t('cart.cartCleared'))
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <h1 class="mb-8 font-heading text-3xl font-semibold text-text-primary">
      {{ t('cart.title') }}
    </h1>

    <EmptyCartState v-if="cartStore.isEmpty" />

    <div v-else class="grid gap-10 lg:grid-cols-[1fr_360px]">
      <div>
        <div class="rounded-lg border border-border bg-surface-alt p-4">
          <CartLineItem v-for="item in cartStore.items" :key="item.variantId" :item="item" />
        </div>
        <div class="mt-6 flex items-center justify-between">
          <RouterLink :to="{ name: 'shop' }" class="animated-link text-sm text-brand-primary">
            {{ t('cart.continueShopping') }}
          </RouterLink>
          <Button
            variant="ghost"
            size="sm"
            class="text-danger hover:bg-danger/10 hover:text-danger"
            @click="clearCart"
          >
            <Trash2 class="h-4 w-4" />
            {{ t('cart.clearCart') }}
          </Button>
        </div>
        <div class="mt-6 max-w-sm">
          <DiscountCodeInput />
        </div>
      </div>

      <CartSummary />
    </div>
  </div>
</template>
