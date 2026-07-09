<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Breadcrumb from '@/components/layout/Breadcrumb.vue'

const { t } = useI18n()

const faqs = computed(() => [
  { q: t('faq.q1'), a: t('faq.a1') },
  { q: t('faq.q2'), a: t('faq.a2') },
  { q: t('faq.q3'), a: t('faq.a3') },
  { q: t('faq.q4'), a: t('faq.a4') },
])
</script>

<template>
  <div class="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('shop.breadcrumbHome'), to: { name: 'home' } },
        { label: t('faq.breadcrumb') },
      ]"
      class="mb-6"
    />
    <h1 class="mb-8 font-heading text-3xl font-semibold text-text-primary">{{ t('faq.title') }}</h1>
    <div class="flex flex-col divide-y divide-border">
      <div v-for="faq in faqs" :key="faq.q" class="py-5">
        <h2 class="font-heading text-base font-semibold text-text-primary">{{ faq.q }}</h2>
        <p class="mt-2 text-sm text-text-muted">{{ faq.a }}</p>
      </div>
    </div>
  </div>
</template>
