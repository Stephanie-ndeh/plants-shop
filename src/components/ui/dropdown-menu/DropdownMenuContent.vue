<script setup lang="ts">
import { DropdownMenuContent as RekaDropdownMenuContent, DropdownMenuPortal } from 'reka-ui'
import { cn } from '@/lib/utils'

interface Props {
  align?: 'start' | 'center' | 'end'
  sideOffset?: number
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  align: 'end',
  sideOffset: 8,
  class: '',
})
</script>

<template>
  <DropdownMenuPortal>
    <RekaDropdownMenuContent
      :align="props.align"
      :side-offset="props.sideOffset"
      :class="
        cn(
          'dropdown-content z-50 min-w-[10rem] overflow-hidden rounded-md border border-border bg-surface-alt p-1 shadow-lg focus:outline-none',
          props.class,
        )
      "
    >
      <slot />
    </RekaDropdownMenuContent>
  </DropdownMenuPortal>
</template>
