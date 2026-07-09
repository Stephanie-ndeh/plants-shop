<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import StarRating from './StarRating.vue'
import { formatDate } from '@/utils/format/date'
import type { Review } from '@/types'

defineProps<{ reviews: Review[] }>()

const { t } = useI18n()
</script>

<template>
  <div v-if="reviews.length === 0" class="py-6 text-sm text-text-muted">
    {{ t('product.noReviews') }}
  </div>
  <ul v-else class="flex flex-col gap-6">
    <li
      v-for="review in reviews"
      :key="review.id"
      class="border-b border-border pb-6 last:border-b-0"
    >
      <div class="mb-1 flex items-center justify-between">
        <span class="text-sm font-medium text-text-primary">{{ review.author }}</span>
        <span class="text-xs text-text-muted">{{ formatDate(review.createdAt) }}</span>
      </div>
      <StarRating :rating="review.rating" class="mb-2" />
      <p class="text-sm text-text-muted">{{ review.comment }}</p>
    </li>
  </ul>
</template>
