<script setup lang="ts">
import { CheckCircle2, XCircle, Info } from 'lucide-vue-next'
import { useUiStore } from '@/stores/ui'
import { cn } from '@/lib/utils'

const uiStore = useUiStore()

const icons = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
}
</script>

<template>
  <div
    class="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4"
    role="status"
    aria-live="polite"
  >
    <TransitionGroup name="toast">
      <div
        v-for="item in uiStore.toasts"
        :key="item.id"
        :class="
          cn(
            'pointer-events-auto flex items-center gap-2 rounded-md border border-border bg-surface-alt px-4 py-3 text-sm shadow-lg',
            item.variant === 'success' && 'text-success',
            item.variant === 'error' && 'text-danger',
            item.variant === 'info' && 'text-text-primary',
          )
        "
      >
        <component :is="icons[item.variant]" class="h-4 w-4 shrink-0" />
        <span class="text-text-primary">{{ item.message }}</span>
      </div>
    </TransitionGroup>
  </div>
</template>
