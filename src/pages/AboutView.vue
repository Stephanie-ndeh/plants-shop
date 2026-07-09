<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Leaf, ShieldCheck, Sprout, Truck } from 'lucide-vue-next'
import Breadcrumb from '@/components/layout/Breadcrumb.vue'
import { Button } from '@/components/ui/button'
import { useFadeUp } from '@/composables/useFadeUp'
import { useScrollReveal } from '@/composables/useScrollReveal'

function placeholder(width: number, height: number, bg: string, text: string) {
  return `https://placehold.co/${width}x${height}/${bg}/f6f3ec?font=playfair-display&text=${encodeURIComponent(text)}`
}

const { t } = useI18n()

const heroImage = placeholder(1600, 640, '1f3b2c', 'Understory Rarities Greenhouse')
const storyImage = placeholder(800, 900, '2f6b3a', 'Our Growing Space')

const values = [
  { icon: Sprout, titleKey: 'about.value1Title', descKey: 'about.value1Desc' },
  { icon: ShieldCheck, titleKey: 'about.value2Title', descKey: 'about.value2Desc' },
  { icon: Leaf, titleKey: 'about.value3Title', descKey: 'about.value3Desc' },
  { icon: Truck, titleKey: 'about.value4Title', descKey: 'about.value4Desc' },
]

const processSteps = [
  {
    image: placeholder(600, 600, 'b5654a', 'Propagation & Care'),
    titleKey: 'about.processStep1Title',
    descKey: 'about.processStep1Desc',
  },
  {
    image: placeholder(600, 600, '16291e', 'Inspection & Packing'),
    titleKey: 'about.processStep2Title',
    descKey: 'about.processStep2Desc',
  },
  {
    image: placeholder(600, 600, '1f3b2c', 'Tracked Delivery'),
    titleKey: 'about.processStep3Title',
    descKey: 'about.processStep3Desc',
  },
]

const heroEl = ref<HTMLElement | null>(null)
useFadeUp(heroEl)

const storyEl = ref<HTMLElement | null>(null)
useFadeUp(storyEl)

const valuesGridEl = ref<HTMLElement | null>(null)
useScrollReveal(valuesGridEl)

const processGridEl = ref<HTMLElement | null>(null)
useScrollReveal(processGridEl)
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('shop.breadcrumbHome'), to: { name: 'home' } },
        { label: t('about.breadcrumb') },
      ]"
      class="mb-6"
    />

    <div class="mx-auto max-w-2xl text-center">
      <h1 class="font-heading text-3xl font-semibold text-text-primary sm:text-4xl">
        {{ t('about.title') }}
      </h1>
      <p class="mt-4 text-text-muted">{{ t('about.heroSubtitle') }}</p>
    </div>

    <div ref="heroEl" class="fade-up mt-8 overflow-hidden rounded-xl">
      <img
        :src="heroImage"
        :alt="t('about.title')"
        class="h-auto w-full object-cover"
        loading="lazy"
      />
    </div>

    <p class="mx-auto mt-8 max-w-2xl text-center text-text-muted">{{ t('about.paragraph1') }}</p>

    <div ref="storyEl" class="fade-up mt-20 grid items-center gap-10 md:grid-cols-2">
      <div class="overflow-hidden rounded-xl md:order-2">
        <img
          :src="storyImage"
          :alt="t('about.storyTitle')"
          class="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div class="md:order-1">
        <h2 class="font-heading text-2xl font-semibold text-text-primary">
          {{ t('about.storyTitle') }}
        </h2>
        <p class="mt-4 text-text-muted">{{ t('about.storyParagraph1') }}</p>
        <p class="mt-4 text-text-muted">{{ t('about.storyParagraph2') }}</p>
      </div>
    </div>

    <div class="mt-20">
      <h2 class="text-center font-heading text-2xl font-semibold text-text-primary">
        {{ t('about.valuesTitle') }}
      </h2>
      <div ref="valuesGridEl" class="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="value in values"
          :key="value.titleKey"
          class="stagger-item flex flex-col items-center gap-3 text-center"
        >
          <div
            class="flex h-12 w-12 items-center justify-center rounded-full bg-surface-sunken text-brand-primary"
          >
            <component :is="value.icon" class="h-6 w-6" />
          </div>
          <h3 class="font-heading text-sm font-semibold text-text-primary">
            {{ t(value.titleKey) }}
          </h3>
          <p class="text-xs text-text-muted">{{ t(value.descKey) }}</p>
        </div>
      </div>
    </div>

    <div class="mt-20 rounded-xl bg-surface-sunken p-6 sm:p-10">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="font-heading text-2xl font-semibold text-text-primary">
          {{ t('about.processTitle') }}
        </h2>
        <p class="mt-3 text-text-muted">{{ t('about.processSubtitle') }}</p>
      </div>
      <div ref="processGridEl" class="mt-8 grid gap-6 sm:grid-cols-3">
        <div
          v-for="(step, index) in processSteps"
          :key="step.titleKey"
          class="stagger-item flex flex-col overflow-hidden rounded-lg bg-surface-alt"
        >
          <img
            :src="step.image"
            :alt="t(step.titleKey)"
            class="aspect-square w-full object-cover"
            loading="lazy"
          />
          <div class="p-4">
            <span
              class="font-heading text-xs font-semibold uppercase tracking-wide text-brand-secondary"
              >{{ t('about.stepLabel') }} {{ index + 1 }}</span
            >
            <h3 class="mt-1 font-heading text-base font-semibold text-text-primary">
              {{ t(step.titleKey) }}
            </h3>
            <p class="mt-2 text-sm text-text-muted">{{ t(step.descKey) }}</p>
          </div>
        </div>
      </div>
    </div>

    <div
      class="mt-20 flex flex-col items-center gap-6 rounded-xl border border-border bg-surface-alt p-8 text-center sm:flex-row sm:text-left"
    >
      <div class="flex-1">
        <h2 class="font-heading text-xl font-semibold text-text-primary">
          {{ t('about.closingTitle') }}
        </h2>
        <p class="mt-2 text-text-muted">
          {{ t('about.paragraph3Before') }}
          <RouterLink
            :to="{ name: 'refund-returns-policy' }"
            class="animated-link text-brand-primary"
          >
            {{ t('about.paragraph3LinkText') }}</RouterLink
          >.
        </p>
      </div>
      <Button as-child variant="outline" class="shrink-0">
        <RouterLink :to="{ name: 'shop' }">{{ t('home.featuredCta') }}</RouterLink>
      </Button>
    </div>
  </div>
</template>
