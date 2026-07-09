<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{ images: string[]; alt: string }>()

const activeIndex = ref(0)

watch(
  () => props.images,
  () => (activeIndex.value = 0),
)
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="zoom-image aspect-square overflow-hidden rounded-lg bg-surface-sunken">
      <img :src="images[activeIndex]" :alt="alt" class="h-full w-full object-cover" />
    </div>
    <div v-if="images.length > 1" class="flex gap-2">
      <button
        v-for="(image, index) in images"
        :key="image"
        type="button"
        class="h-16 w-16 shrink-0 overflow-hidden rounded-md border-2"
        :class="index === activeIndex ? 'border-brand-primary' : 'border-transparent'"
        :aria-current="index === activeIndex ? 'true' : undefined"
        @click="activeIndex = index"
      >
        <img
          :src="image"
          :alt="`${alt} thumbnail ${index + 1}`"
          class="h-full w-full object-cover"
        />
      </button>
    </div>
  </div>
</template>
