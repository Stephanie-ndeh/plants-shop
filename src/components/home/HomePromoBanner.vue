<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Button } from '@/components/ui/button'
import { useFadeUp } from '@/composables/useFadeUp'

const { t } = useI18n()

const sectionEl = ref<HTMLElement | null>(null)
useFadeUp(sectionEl)
</script>

<template>
  <section ref="sectionEl" class="fade-up bg-brand-primary">
    <div
      class="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-14 text-center sm:px-6 lg:px-8"
    >
      <h2 class="font-heading text-2xl font-semibold text-text-inverse">
        {{ t('home.promoTitle') }}
      </h2>
      <p class="max-w-xl text-sm text-text-inverse/80">{{ t('home.promoSubtitle') }}</p>
      <Button as-child variant="secondary" size="lg">
        <RouterLink :to="{ name: 'shop' }">{{ t('home.promoCta') }}</RouterLink>
      </Button>
    </div>
  </section>
</template>
