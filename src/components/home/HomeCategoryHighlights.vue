<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Button } from '@/components/ui/button'
import { useFadeUp } from '@/composables/useFadeUp'
import { useScrollReveal } from '@/composables/useScrollReveal'

const { t } = useI18n()

const sectionEl = ref<HTMLElement | null>(null)
const gridEl = ref<HTMLElement | null>(null)
useFadeUp(sectionEl)
useScrollReveal(gridEl)

const highlights = [
  {
    slug: 'aroids',
    title: 'Variegated Aroids',
    description: 'Monstera, Philodendron and Anthurium prized for their striking variegation.',
    image: 'https://placehold.co/700x500/1f3b2c/f6f3ec?text=Aroids',
  },
  {
    slug: 'succulents',
    title: 'Collector Succulents',
    description:
      'Sculptural Euphorbia and trailing variegated succulents for any light-filled space.',
    image: 'https://placehold.co/700x500/2f6b3a/f6f3ec?text=Succulents',
  },
  {
    slug: 'exotic-palms',
    title: 'Exotic Palms',
    description: 'Statement palms that transform a room or patio into a lush retreat.',
    image: 'https://placehold.co/700x500/16291e/f6f3ec?text=Exotic+Palms',
  },
]
</script>

<template>
  <section ref="sectionEl" class="fade-up mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <h2 class="mb-8 text-center font-heading text-2xl font-semibold text-text-primary">
      {{ t('home.categoriesTitle') }}
    </h2>
    <div ref="gridEl" class="grid gap-6 md:grid-cols-3">
      <div
        v-for="item in highlights"
        :key="item.slug"
        class="stagger-item hover-lift overflow-hidden rounded-lg border border-border bg-surface-alt"
      >
        <div class="zoom-image aspect-[4/3] overflow-hidden">
          <img
            :src="item.image"
            :alt="item.title"
            class="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
        <div class="p-5">
          <h3 class="font-heading text-lg font-semibold text-text-primary">{{ item.title }}</h3>
          <p class="mt-1.5 text-sm text-text-muted">{{ item.description }}</p>
          <Button as-child variant="link" class="mt-3">
            <RouterLink :to="{ name: 'shop', params: { categorySlug: item.slug } }">
              {{ t('home.categoriesCta') }}
            </RouterLink>
          </Button>
        </div>
      </div>
    </div>
  </section>
</template>
