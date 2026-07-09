<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'

export interface BreadcrumbItem {
  label: string
  to?: { name: string; params?: Record<string, string> }
}

defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav class="flex items-center gap-1.5 text-sm text-text-muted" aria-label="Breadcrumb">
    <template v-for="(item, index) in items" :key="item.label">
      <RouterLink v-if="item.to" :to="item.to" class="hover:text-brand-primary">
        {{ item.label }}
      </RouterLink>
      <span v-else class="text-text-primary">{{ item.label }}</span>
      <ChevronRight v-if="index < items.length - 1" class="h-3.5 w-3.5" />
    </template>
  </nav>
</template>
