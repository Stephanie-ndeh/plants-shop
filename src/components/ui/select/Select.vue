<script setup lang="ts">
import { cn } from '@/lib/utils'
import type { SelectOption } from '.'

interface Props {
  options: SelectOption[]
  placeholder?: string
  required?: boolean
  class?: string
}

withDefaults(defineProps<Props>(), {
  placeholder: '',
  required: false,
  class: '',
})

defineOptions({ inheritAttrs: false })

const modelValue = defineModel<string>()
</script>

<template>
  <div class="relative">
    <select
      v-model="modelValue"
      :required="required"
      v-bind="$attrs"
      :class="
        cn(
          'h-11 w-full appearance-none rounded-md border border-border-strong bg-surface-alt px-3 pr-9 text-base text-text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary',
          $props.class,
        )
      "
    >
      <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <svg
      class="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 7.5L10 12.5L15 7.5"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </div>
</template>
