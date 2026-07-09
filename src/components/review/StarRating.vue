<script setup lang="ts">
import { Star } from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{
    rating: number
    size?: 'sm' | 'md'
  }>(),
  { size: 'sm' },
)

const sizeClass = props.size === 'sm' ? 'h-3.5 w-3.5' : 'h-5 w-5'
</script>

<template>
  <div class="flex items-center gap-0.5" role="img" :aria-label="`${rating} out of 5 stars`">
    <Star
      v-for="index in 5"
      :key="index"
      :class="[
        sizeClass,
        index <= Math.round(rating)
          ? 'fill-brand-secondary text-brand-secondary'
          : 'text-border-strong',
      ]"
    />
  </div>
</template>
