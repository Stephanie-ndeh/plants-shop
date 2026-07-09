<script setup lang="ts">
import { Minus, Plus } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'

const model = defineModel<number>({ required: true })

const { t } = useI18n()

function decrement() {
  if (model.value > 1) model.value -= 1
}

function increment() {
  model.value += 1
}
</script>

<template>
  <div class="flex items-center rounded-md border border-border-strong">
    <button
      type="button"
      class="p-2.5 text-text-muted hover:text-text-primary"
      :aria-label="t('common.decreaseQuantity')"
      @click="decrement"
    >
      <Minus class="h-4 w-4" />
    </button>
    <input
      v-model.number="model"
      type="number"
      min="1"
      :aria-label="t('product.quantity')"
      class="w-12 border-0 bg-transparent text-center text-base focus:outline-none"
    />
    <button
      type="button"
      class="p-2.5 text-text-muted hover:text-text-primary"
      :aria-label="t('common.increaseQuantity')"
      @click="increment"
    >
      <Plus class="h-4 w-4" />
    </button>
  </div>
</template>
