<script setup lang="ts">
import { cn } from '@/lib/utils'

interface Props {
  class?: string
  for?: string
}

defineProps<Props>()
</script>

<template>
  <label :for="$props.for" :class="cn('text-sm font-medium text-text-primary', $props.class)">
    <slot />
  </label>
</template>
