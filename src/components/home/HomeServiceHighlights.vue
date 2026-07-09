<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Truck, ShieldCheck, Tag, Lock } from 'lucide-vue-next'
import { useScrollReveal } from '@/composables/useScrollReveal'

const { t } = useI18n()

const services = [
  { icon: Truck, titleKey: 'home.serviceShippingTitle', descKey: 'home.serviceShippingDesc' },
  { icon: ShieldCheck, titleKey: 'home.serviceQualityTitle', descKey: 'home.serviceQualityDesc' },
  { icon: Tag, titleKey: 'home.serviceOffersTitle', descKey: 'home.serviceOffersDesc' },
  { icon: Lock, titleKey: 'home.servicePaymentTitle', descKey: 'home.servicePaymentDesc' },
]

const gridEl = ref<HTMLElement | null>(null)
useScrollReveal(gridEl)
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <h2 class="sr-only">{{ t('home.servicesTitle') }}</h2>
    <div ref="gridEl" class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="service in services"
        :key="service.titleKey"
        class="stagger-item flex flex-col items-center gap-3 text-center"
      >
        <div
          class="flex h-12 w-12 items-center justify-center rounded-full bg-surface-sunken text-brand-primary"
        >
          <component :is="service.icon" class="h-6 w-6" />
        </div>
        <h3 class="font-heading text-sm font-semibold text-text-primary">
          {{ t(service.titleKey) }}
        </h3>
        <p class="text-xs text-text-muted">{{ t(service.descKey) }}</p>
      </div>
    </div>
  </section>
</template>
