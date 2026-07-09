<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import ReviewList from '@/components/review/ReviewList.vue'
import { cn } from '@/lib/utils'
import type { Product, Review } from '@/types'

const props = defineProps<{ product: Product; reviews: Review[] }>()

const { t } = useI18n()

const tabs = ['description', 'additionalInfo', 'reviews'] as const
const activeTab = ref<(typeof tabs)[number]>('description')

const tabLabels: Record<(typeof tabs)[number], string> = {
  description: t('product.descriptionTab'),
  additionalInfo: t('product.additionalInfoTab'),
  reviews: `${t('product.reviewsTab')} (${props.reviews.length})`,
}
</script>

<template>
  <div class="mt-12">
    <div class="flex gap-6 border-b border-border">
      <button
        v-for="tab in tabs"
        :key="tab"
        type="button"
        :class="
          cn(
            'border-b-2 pb-3 text-sm font-medium',
            activeTab === tab
              ? 'border-brand-primary text-text-primary'
              : 'border-transparent text-text-muted hover:text-text-primary',
          )
        "
        @click="activeTab = tab"
      >
        {{ tabLabels[tab] }}
      </button>
    </div>

    <div class="py-6 text-sm text-text-muted">
      <p v-if="activeTab === 'description'">{{ product.description }}</p>
      <p v-else-if="activeTab === 'additionalInfo'">{{ product.additionalInfo }}</p>
      <ReviewList v-else :reviews="reviews" />
    </div>
  </div>
</template>
