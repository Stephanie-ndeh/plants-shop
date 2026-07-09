<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Menu, Leaf, ShoppingCart } from 'lucide-vue-next'
import { useUiStore } from '@/stores/ui'
import { useCartStore } from '@/stores/cart'
import CartDrawer from './CartDrawer.vue'
import MobileMenu from './MobileMenu.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'

const { t } = useI18n()
const uiStore = useUiStore()
const cartStore = useCartStore()

const navLinks = [
  { to: { name: 'home' }, labelKey: 'nav.home' },
  { to: { name: 'shop' }, labelKey: 'nav.shop' },
  { to: { name: 'about' }, labelKey: 'nav.about' },
  { to: { name: 'contact' }, labelKey: 'nav.contact' },
  { to: { name: 'order-payment-info' }, labelKey: 'nav.orderPayment' },
]
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-border bg-surface-alt/95 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <RouterLink
        :to="{ name: 'home' }"
        class="flex items-center gap-2 font-heading text-lg font-semibold text-brand-primary"
      >
        <Leaf class="h-5 w-5" />
        <span>Understory Rarities</span>
      </RouterLink>

      <nav class="hidden items-center gap-8 md:flex">
        <RouterLink
          v-for="link in navLinks"
          :key="link.labelKey"
          :to="link.to"
          class="animated-link text-sm font-medium text-text-primary"
        >
          {{ t(link.labelKey) }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-2">
        <div class="hidden sm:block">
          <LanguageSwitcher />
        </div>

        <button
          type="button"
          class="relative rounded-md p-2 text-text-primary hover:bg-surface-sunken"
          :aria-label="t('nav.cart')"
          @click="uiStore.toggleCartDrawer(true)"
        >
          <ShoppingCart class="h-5 w-5" />
          <span
            v-if="cartStore.itemCount > 0"
            class="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-secondary px-1 text-[10px] font-semibold text-text-inverse"
          >
            {{ cartStore.itemCount }}
          </span>
        </button>

        <button
          type="button"
          class="rounded-md p-2 text-text-primary hover:bg-surface-sunken md:hidden"
          :aria-label="t('nav.openMenu')"
          @click="uiStore.toggleMobileMenu(true)"
        >
          <Menu class="h-5 w-5" />
        </button>
      </div>
    </div>

    <MobileMenu :nav-links="navLinks" />
    <CartDrawer />
  </header>
</template>
