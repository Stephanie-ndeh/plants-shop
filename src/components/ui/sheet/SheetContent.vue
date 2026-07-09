<script setup lang="ts">
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from 'reka-ui'
import { X } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

interface Props {
  side?: 'left' | 'right' | 'bottom'
  title?: string
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  side: 'right',
  title: '',
  class: '',
})

const sideClasses: Record<NonNullable<Props['side']>, string> = {
  left: 'inset-y-0 left-0 h-full w-full max-w-sm',
  right: 'inset-y-0 right-0 h-full w-full max-w-sm',
  bottom: 'inset-x-0 bottom-0 max-h-[85vh] rounded-t-xl',
}

const sideOffset: Record<NonNullable<Props['side']>, Record<string, string>> = {
  left: { '--sheet-offset-x': '-100%' },
  right: { '--sheet-offset-x': '100%' },
  bottom: { '--sheet-offset-y': '100%' },
}
</script>

<template>
  <DialogPortal>
    <DialogOverlay class="sheet-overlay fixed inset-0 z-40 bg-overlay" />
    <DialogContent
      :style="sideOffset[props.side]"
      :class="
        cn(
          'sheet-content fixed z-50 flex flex-col bg-surface-alt p-6 shadow-xl focus:outline-none',
          sideClasses[props.side],
        )
      "
    >
      <div class="mb-4 flex items-center justify-between">
        <DialogTitle v-if="title" class="font-heading text-lg text-text-primary">
          {{ title }}
        </DialogTitle>
        <span v-else class="sr-only"><DialogTitle>Panel</DialogTitle></span>
        <DialogClose
          class="rounded-md p-1.5 text-text-muted hover:bg-surface-sunken hover:text-text-primary"
          aria-label="Close"
        >
          <X class="h-5 w-5" />
        </DialogClose>
      </div>
      <DialogDescription class="sr-only">{{ title || 'Panel' }}</DialogDescription>
      <div class="flex-1 overflow-y-auto">
        <slot />
      </div>
    </DialogContent>
  </DialogPortal>
</template>
