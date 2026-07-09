<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useUiStore } from '@/stores/ui'
import { useCartStore } from '@/stores/cart'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import CartLineItem from '@/components/cart/CartLineItem.vue'
import { formatUSD } from '@/utils/format/currency'

const { t } = useI18n()
const router = useRouter()
const uiStore = useUiStore()
const cartStore = useCartStore()

function goToCheckout() {
  uiStore.toggleCartDrawer(false)
  router.push({ name: 'cart' })
}
</script>

<template>
  <Sheet :open="uiStore.isCartDrawerOpen" @update:open="uiStore.toggleCartDrawer">
    <SheetContent side="right" :title="t('cart.title')">
      <div v-if="cartStore.isEmpty" class="flex flex-col items-center gap-4 py-12 text-center">
        <p class="text-text-muted">{{ t('cart.empty') }}</p>
        <Button as-child variant="outline" @click="uiStore.toggleCartDrawer(false)">
          <RouterLink :to="{ name: 'shop' }">{{ t('cart.emptyCta') }}</RouterLink>
        </Button>
      </div>
      <template v-else>
        <div class="flex flex-col">
          <CartLineItem
            v-for="item in cartStore.items"
            :key="item.variantId"
            :item="item"
            compact
          />
        </div>
        <div class="mt-4 border-t border-border pt-4">
          <div class="mb-4 flex items-center justify-between text-sm font-semibold">
            <span>{{ t('cart.subtotal') }}</span>
            <span>{{ formatUSD(cartStore.subtotal) }}</span>
          </div>
          <Button class="w-full" @click="goToCheckout">{{ t('cart.checkoutCta') }}</Button>
        </div>
      </template>
    </SheetContent>
  </Sheet>
</template>
