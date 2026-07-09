<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Button } from '@/components/ui/button'
import { useFadeUp } from '@/composables/useFadeUp'

const props = withDefaults(
  defineProps<{
    title: string
    description: string
    image: string
    categorySlug: string
    reverse?: boolean
  }>(),
  { reverse: false },
)

const { t } = useI18n()

const sectionEl = ref<HTMLElement | null>(null)
useFadeUp(sectionEl)
</script>

<template>
  <section ref="sectionEl" class="fade-up mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div
      class="grid items-center gap-10 md:grid-cols-2"
      :class="{ 'md:[direction:rtl]': props.reverse }"
    >
      <div class="zoom-image overflow-hidden rounded-xl md:[direction:ltr]">
        <img :src="image" :alt="title" class="h-full w-full object-cover" loading="lazy" />
      </div>
      <div class="md:[direction:ltr]">
        <h3 class="font-heading text-2xl font-semibold text-text-primary">{{ title }}</h3>
        <p class="mt-3 text-text-muted">{{ description }}</p>
        <Button as-child class="mt-6">
          <RouterLink :to="{ name: 'shop', params: { categorySlug } }">{{
            t('home.spotlightCta')
          }}</RouterLink>
        </Button>
      </div>
    </div>
  </section>
</template>
