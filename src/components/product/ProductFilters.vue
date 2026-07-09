<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import type { Category } from '@/types'

const props = defineProps<{
  categories: Category[]
  activeCategorySlug?: string
}>()

const minPrice = defineModel<string>('minPrice', { default: '' })
const maxPrice = defineModel<string>('maxPrice', { default: '' })

const { t } = useI18n()

const draftMin = ref(minPrice.value)
const draftMax = ref(maxPrice.value)

watch([minPrice, maxPrice], ([min, max]) => {
  draftMin.value = min
  draftMax.value = max
})

function applyPriceFilter() {
  minPrice.value = draftMin.value
  maxPrice.value = draftMax.value
}

const topLevelCategories = props.categories.filter((category) => category.parentSlug === null)
function childrenOf(slug: string) {
  return props.categories.filter((category) => category.parentSlug === slug)
}
</script>

<template>
  <aside class="flex flex-col gap-8">
    <div>
      <h3 class="mb-3 font-heading text-sm font-semibold text-text-primary">
        {{ t('shop.priceFilterTitle') }}
      </h3>
      <form class="flex flex-col gap-2" @submit.prevent="applyPriceFilter">
        <div class="flex items-center gap-2">
          <Input v-model="draftMin" type="number" min="0" :placeholder="t('shop.priceMin')" />
          <Input v-model="draftMax" type="number" min="0" :placeholder="t('shop.priceMax')" />
        </div>
        <Button type="submit" variant="outline" size="sm">{{ t('shop.filterApply') }}</Button>
      </form>
    </div>

    <div>
      <h3 class="mb-3 font-heading text-sm font-semibold text-text-primary">
        {{ t('shop.categoryFilterTitle') }}
      </h3>
      <ul class="flex flex-col gap-1 text-sm">
        <li>
          <RouterLink
            :to="{ name: 'shop' }"
            class="block rounded-md px-2 py-1.5"
            :class="
              !activeCategorySlug
                ? 'bg-surface-sunken font-medium text-brand-primary'
                : 'text-text-muted hover:text-text-primary'
            "
          >
            All Plants
          </RouterLink>
        </li>
        <li v-for="category in topLevelCategories" :key="category.id">
          <RouterLink
            :to="{ name: 'shop', params: { categorySlug: category.slug } }"
            class="block rounded-md px-2 py-1.5"
            :class="
              activeCategorySlug === category.slug
                ? 'bg-surface-sunken font-medium text-brand-primary'
                : 'text-text-muted hover:text-text-primary'
            "
          >
            {{ category.name }}
          </RouterLink>
          <ul
            v-if="childrenOf(category.slug).length"
            class="ml-3 flex flex-col gap-1 border-l border-border pl-2"
          >
            <li v-for="child in childrenOf(category.slug)" :key="child.id">
              <RouterLink
                :to="{ name: 'shop', params: { categorySlug: child.slug } }"
                class="block rounded-md px-2 py-1 text-xs"
                :class="
                  activeCategorySlug === child.slug
                    ? 'font-medium text-brand-primary'
                    : 'text-text-muted hover:text-text-primary'
                "
              >
                {{ child.name }}
              </RouterLink>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </aside>
</template>
