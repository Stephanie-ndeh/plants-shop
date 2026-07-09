<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Select } from '@/components/ui/select'
import type { SortOption } from '@/composables/useProductFilters'

const model = defineModel<SortOption>({ required: true })

const { t } = useI18n()

const options = computed(() => [
  { label: t('shop.sortDefault'), value: 'default' },
  { label: t('shop.sortPopularity'), value: 'popularity' },
  { label: t('shop.sortRating'), value: 'rating' },
  { label: t('shop.sortLatest'), value: 'latest' },
  { label: t('shop.sortPriceAsc'), value: 'price-asc' },
  { label: t('shop.sortPriceDesc'), value: 'price-desc' },
])
</script>

<template>
  <div class="flex items-center gap-2">
    <label class="whitespace-nowrap text-sm text-text-muted">{{ t('shop.sortLabel') }}</label>
    <Select v-model="model" :options="options" class="w-48" />
  </div>
</template>
