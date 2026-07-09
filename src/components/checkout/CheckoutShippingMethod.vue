<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Truck, Zap } from 'lucide-vue-next'
import { formatUSD } from '@/utils/format/currency'
import { SHIPPING_RATES } from '@/composables/useCheckout'
import type { ShippingMethod } from '@/types'

const model = defineModel<ShippingMethod | null>({ required: true })

const { t } = useI18n()

const options: { value: ShippingMethod; icon: typeof Truck; titleKey: string; etaKey: string }[] = [
  {
    value: 'standard',
    icon: Truck,
    titleKey: 'checkout.shippingStandardTitle',
    etaKey: 'checkout.shippingStandardEta',
  },
  {
    value: 'express',
    icon: Zap,
    titleKey: 'checkout.shippingExpressTitle',
    etaKey: 'checkout.shippingExpressEta',
  },
]
</script>

<template>
  <div>
    <h2 class="font-heading text-lg font-semibold text-text-primary">
      {{ t('checkout.shippingMethodTitle') }}
    </h2>

    <div
      role="radiogroup"
      :aria-label="t('checkout.shippingMethodTitle')"
      class="mt-4 grid gap-3 sm:grid-cols-2"
    >
      <label
        v-for="option in options"
        :key="option.value"
        class="flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors"
        :class="
          model === option.value
            ? 'border-brand-primary bg-surface-sunken'
            : 'border-border bg-surface-alt hover:border-border-strong'
        "
      >
        <input
          v-model="model"
          type="radio"
          name="shippingMethod"
          :value="option.value"
          required
          class="mt-1 h-4 w-4 accent-brand-primary"
        />
        <span class="flex-1">
          <span class="flex items-center gap-2 text-sm font-medium text-text-primary">
            <component :is="option.icon" class="h-4 w-4 text-brand-primary" />
            {{ t(option.titleKey) }}
          </span>
          <span class="mt-1 block text-xs text-text-muted">{{ t(option.etaKey) }}</span>
        </span>
        <span class="text-sm font-semibold text-text-primary">{{
          formatUSD(SHIPPING_RATES[option.value])
        }}</span>
      </label>
    </div>
  </div>
</template>
