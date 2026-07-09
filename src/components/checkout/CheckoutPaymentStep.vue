<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ShieldCheck } from 'lucide-vue-next'
import VisaIcon from '@/components/icons/payment/VisaIcon.vue'
import MastercardIcon from '@/components/icons/payment/MastercardIcon.vue'
import PaypalIcon from '@/components/icons/payment/PaypalIcon.vue'
import BitcoinIcon from '@/components/icons/payment/BitcoinIcon.vue'
import type { PaymentMethod } from '@/types'

const { t } = useI18n()

const paymentMethod = defineModel<PaymentMethod | null>('paymentMethod', { required: true })

const options: { value: PaymentMethod; titleKey: string; descKey: string; noticeKey: string }[] = [
  {
    value: 'card',
    titleKey: 'checkout.paymentMethodCardTitle',
    descKey: 'checkout.paymentMethodCardDesc',
    noticeKey: 'checkout.paymentRedirectCardNotice',
  },
  {
    value: 'paypal',
    titleKey: 'checkout.paymentMethodPaypalTitle',
    descKey: 'checkout.paymentMethodPaypalDesc',
    noticeKey: 'checkout.paymentRedirectPaypalNotice',
  },
  {
    value: 'crypto',
    titleKey: 'checkout.paymentMethodCryptoTitle',
    descKey: 'checkout.paymentMethodCryptoDesc',
    noticeKey: 'checkout.paymentRedirectCryptoNotice',
  },
]

const selectedOption = computed(() =>
  options.find((option) => option.value === paymentMethod.value),
)
</script>

<template>
  <div class="flex flex-col gap-4">
    <h2 class="font-heading text-lg font-semibold text-text-primary">
      {{ t('checkout.paymentTitle') }}
    </h2>

    <div
      class="flex items-start gap-2 rounded-md border border-border bg-surface-sunken p-3 text-xs text-text-muted"
    >
      <ShieldCheck class="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
      <p>{{ t('checkout.paymentSimulatedNotice') }}</p>
    </div>

    <div
      role="radiogroup"
      :aria-label="t('checkout.paymentTitle')"
      class="grid gap-3 sm:grid-cols-3"
    >
      <label
        v-for="option in options"
        :key="option.value"
        class="flex cursor-pointer flex-col gap-3 rounded-lg border p-4 transition-colors"
        :class="
          paymentMethod === option.value
            ? 'border-brand-primary bg-surface-sunken'
            : 'border-border bg-surface-alt hover:border-border-strong'
        "
      >
        <div class="flex items-center justify-between">
          <input
            v-model="paymentMethod"
            type="radio"
            name="paymentMethod"
            :value="option.value"
            required
            class="h-4 w-4 accent-brand-primary"
          />
          <div class="flex items-center gap-1">
            <template v-if="option.value === 'card'">
              <VisaIcon />
              <MastercardIcon />
            </template>
            <PaypalIcon v-else-if="option.value === 'paypal'" />
            <BitcoinIcon v-else />
          </div>
        </div>
        <span class="text-sm font-medium text-text-primary">{{ t(option.titleKey) }}</span>
        <span class="text-xs text-text-muted">{{ t(option.descKey) }}</span>
      </label>
    </div>

    <p
      v-if="selectedOption"
      class="rounded-md border border-border bg-surface-alt p-3 text-sm text-text-muted"
    >
      {{ t(selectedOption.noticeKey) }}
    </p>
  </div>
</template>
