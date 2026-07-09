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
  <section ref="sectionEl" class="fade-up border-b border-border bg-surface-sunken">
    <div
      class="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-8"
    >
      <div>
        <p class="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-secondary">
          {{ t('home.heroEyebrow') }}
        </p>
        <h1 class="font-heading text-4xl font-semibold leading-tight text-text-primary sm:text-5xl">
          {{ t('home.heroTitle') }}
        </h1>
        <p class="mt-4 max-w-md text-text-muted">{{ t('home.heroSubtitle') }}</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <Button as-child size="lg">
            <RouterLink :to="{ name: 'shop' }">{{ t('home.heroCtaPrimary') }}</RouterLink>
          </Button>
          <Button as-child size="lg" variant="outline">
            <RouterLink :to="{ name: 'about' }">{{ t('home.heroCtaSecondary') }}</RouterLink>
          </Button>
        </div>
      </div>
      <div class="zoom-image overflow-hidden rounded-xl">
        <img
          src="https://placehold.co/900x900/1f3b2c/f6f3ec?text=Rare+Plant+Collection"
          alt="A curated collection of rare ornamental plants"
          class="h-full w-full object-cover"
        />
      </div>
    </div>
  </section>
</template>
