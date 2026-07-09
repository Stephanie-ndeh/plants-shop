<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Select, type SelectOption } from '@/components/ui/select'
import { formatUSD } from '@/utils/format/currency'
import type { ProductVariant } from '@/types'

const props = defineProps<{ variants: ProductVariant[] }>()
const model = defineModel<string>({ required: true })

const { t } = useI18n()

const options: SelectOption[] = props.variants.map((variant) => ({
  label: `${variant.label} — ${formatUSD(variant.price)}`,
  value: variant.id,
}))
</script>

<template>
  <div>
    <label class="mb-1.5 block text-sm font-medium text-text-primary">
      {{ t('product.variantLabel') }}
    </label>
    <Select v-model="model" :options="options" />
  </div>
</template>
