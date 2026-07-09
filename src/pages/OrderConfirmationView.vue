<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { CheckCircle2 } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'

const route = useRoute()
const { t } = useI18n()
</script>

<template>
  <div class="flex flex-col items-center gap-4 py-16 text-center">
    <CheckCircle2 class="h-12 w-12 text-success" />
    <h1 class="font-heading text-3xl font-semibold text-text-primary">
      {{ t('orderConfirmation.title') }}
    </h1>
    <p class="max-w-md text-text-muted">{{ t('orderConfirmation.subtitle') }}</p>
    <p v-if="route.query.order" class="text-sm text-text-muted">
      {{ t('orderConfirmation.orderNumber') }}:
      <span class="font-medium text-text-primary">{{ route.query.order }}</span>
    </p>
    <Button as-child class="mt-4">
      <RouterLink :to="{ name: 'shop' }">{{ t('orderConfirmation.continueShopping') }}</RouterLink>
    </Button>
  </div>
</template>
