<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ShoppingCart } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'

const { t } = useI18n()
</script>

<template>
  <div class="flex flex-col items-center gap-4 py-20 text-center">
    <ShoppingCart class="h-10 w-10 text-text-muted" />
    <p class="text-text-muted">{{ t('cart.empty') }}</p>
    <Button as-child variant="outline">
      <RouterLink :to="{ name: 'shop' }">{{ t('cart.emptyCta') }}</RouterLink>
    </Button>
  </div>
</template>
