<script setup lang="ts">
import { computed } from 'vue'
import { ChevronRight } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

const props = defineProps<{ page: number; pageCount: number }>()
const emit = defineEmits<{ 'update:page': [page: number] }>()

const pages = computed(() => Array.from({ length: props.pageCount }, (_, i) => i + 1))
</script>

<template>
  <nav v-if="pageCount > 1" class="flex items-center justify-center gap-1" aria-label="Pagination">
    <button
      v-for="p in pages"
      :key="p"
      type="button"
      :class="
        cn(
          'flex h-9 w-9 items-center justify-center rounded-md text-sm',
          p === page
            ? 'bg-brand-primary text-text-inverse'
            : 'text-text-primary hover:bg-surface-sunken',
        )
      "
      :aria-current="p === page ? 'page' : undefined"
      @click="emit('update:page', p)"
    >
      {{ p }}
    </button>
    <button
      v-if="page < pageCount"
      type="button"
      class="flex h-9 w-9 items-center justify-center rounded-md text-text-primary hover:bg-surface-sunken"
      aria-label="Next page"
      @click="emit('update:page', page + 1)"
    >
      <ChevronRight class="h-4 w-4" />
    </button>
  </nav>
</template>
