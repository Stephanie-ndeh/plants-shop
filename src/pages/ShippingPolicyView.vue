<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Breadcrumb from '@/components/layout/Breadcrumb.vue'

const { t } = useI18n()
</script>

<template>
  <div class="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('shop.breadcrumbHome'), to: { name: 'home' } },
        { label: t('shippingPolicy.breadcrumb') },
      ]"
      class="mb-6"
    />
    <h1 class="mb-6 font-heading text-3xl font-semibold text-text-primary">
      {{ t('shippingPolicy.title') }}
    </h1>
    <div class="flex flex-col gap-4 text-sm text-text-muted">
      <p>{{ t('shippingPolicy.p1') }}</p>
      <p>{{ t('shippingPolicy.p2') }}</p>
      <p>{{ t('shippingPolicy.p3') }}</p>
      <p>{{ t('shippingPolicy.p4') }}</p>
    </div>
  </div>
</template>
