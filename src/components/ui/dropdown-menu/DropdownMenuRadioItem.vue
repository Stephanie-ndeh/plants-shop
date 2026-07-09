<script setup lang="ts">
import {
  DropdownMenuItemIndicator,
  DropdownMenuRadioItem as RekaDropdownMenuRadioItem,
} from 'reka-ui'
import { Check } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

interface Props {
  value: string
  class?: string
}

const props = defineProps<Props>()
</script>

<template>
  <RekaDropdownMenuRadioItem
    :value="props.value"
    :class="
      cn(
        'flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-text-primary outline-none data-[highlighted]:bg-surface-sunken',
        props.class,
      )
    "
  >
    <slot />
    <DropdownMenuItemIndicator class="ml-auto flex h-4 w-4 shrink-0 items-center justify-center">
      <Check class="h-3.5 w-3.5 text-brand-primary" />
    </DropdownMenuItemIndicator>
  </RekaDropdownMenuRadioItem>
</template>
