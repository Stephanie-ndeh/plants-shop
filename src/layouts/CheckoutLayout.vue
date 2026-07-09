<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Leaf, ArrowLeft } from 'lucide-vue-next'

const { t } = useI18n()
</script>

<template>
  <div class="flex min-h-screen flex-col bg-surface">
    <header class="border-b border-border bg-surface-alt">
      <div class="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
        <RouterLink
          :to="{ name: 'home' }"
          class="flex items-center gap-2 font-heading text-lg font-semibold text-brand-primary"
        >
          <Leaf class="h-5 w-5" />
          <span>Understory Rarities</span>
        </RouterLink>
        <RouterLink
          :to="{ name: 'cart' }"
          class="flex items-center gap-1.5 text-sm text-text-muted hover:text-brand-primary"
        >
          <ArrowLeft class="h-4 w-4" />
          {{ t('checkout.backToCart') }}
        </RouterLink>
      </div>
    </header>
    <main class="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6">
      <slot />
    </main>
  </div>
</template>
