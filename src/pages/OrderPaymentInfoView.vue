<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Truck, CreditCard, ShieldCheck } from 'lucide-vue-next'
import Breadcrumb from '@/components/layout/Breadcrumb.vue'
import { Button } from '@/components/ui/button'

const { t } = useI18n()
</script>

<template>
  <div class="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('shop.breadcrumbHome'), to: { name: 'home' } },
        { label: t('orderPaymentInfo.breadcrumb') },
      ]"
      class="mb-6"
    />
    <h1 class="mb-8 font-heading text-3xl font-semibold text-text-primary">
      {{ t('orderPaymentInfo.title') }}
    </h1>

    <div class="flex flex-col gap-8">
      <section class="flex gap-4">
        <Truck class="h-6 w-6 shrink-0 text-brand-primary" />
        <div>
          <h2 class="font-heading text-lg font-semibold text-text-primary">
            {{ t('orderPaymentInfo.orderTitle') }}
          </h2>
          <p class="mt-1.5 text-sm text-text-muted">{{ t('orderPaymentInfo.orderDesc') }}</p>
        </div>
      </section>

      <section class="flex gap-4">
        <CreditCard class="h-6 w-6 shrink-0 text-brand-primary" />
        <div>
          <h2 class="font-heading text-lg font-semibold text-text-primary">
            {{ t('orderPaymentInfo.paymentTitle') }}
          </h2>
          <p class="mt-1.5 text-sm text-text-muted">{{ t('orderPaymentInfo.paymentDesc') }}</p>
        </div>
      </section>

      <section class="flex gap-4">
        <ShieldCheck class="h-6 w-6 shrink-0 text-brand-primary" />
        <div>
          <h2 class="font-heading text-lg font-semibold text-text-primary">
            {{ t('orderPaymentInfo.securityTitle') }}
          </h2>
          <p class="mt-1.5 text-sm text-text-muted">
            {{ t('orderPaymentInfo.securityDescBefore') }}
            <RouterLink :to="{ name: 'privacy-policy' }" class="animated-link text-brand-primary">{{
              t('orderPaymentInfo.securityDescLinkText')
            }}</RouterLink>
            {{ t('orderPaymentInfo.securityDescAfter') }}
          </p>
        </div>
      </section>

      <Button as-child class="self-start">
        <RouterLink :to="{ name: 'shop' }">{{ t('orderPaymentInfo.startShopping') }}</RouterLink>
      </Button>
    </div>
  </div>
</template>
