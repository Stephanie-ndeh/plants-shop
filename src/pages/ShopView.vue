<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { SlidersHorizontal } from 'lucide-vue-next'
import { useProductsStore } from '@/stores/products'
import { useProductFilters } from '@/composables/useProductFilters'
import Breadcrumb from '@/components/layout/Breadcrumb.vue'
import Pagination from '@/components/layout/Pagination.vue'
import ProductFilters from '@/components/product/ProductFilters.vue'
import ProductGrid from '@/components/product/ProductGrid.vue'
import ProductSortSelect from '@/components/product/ProductSortSelect.vue'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent } from '@/components/ui/sheet'

const { t } = useI18n()
const route = useRoute()
const productsStore = useProductsStore()
const mobileFiltersOpen = ref(false)

onMounted(() => productsStore.init())

watch(
  () => route.params.categorySlug,
  () => (mobileFiltersOpen.value = false),
)

const { filters, categorySlug, pagedProducts, total, pageCount, pageSize, setPage, clearFilters } =
  useProductFilters(computed(() => productsStore.products))

const rangeFrom = computed(() => (total.value === 0 ? 0 : (filters.page - 1) * pageSize + 1))
const rangeTo = computed(() => Math.min(filters.page * pageSize, total.value))
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('shop.breadcrumbHome'), to: { name: 'home' } },
        { label: t('shop.breadcrumbShop') },
      ]"
      class="mb-6"
    />

    <div class="grid gap-10 lg:grid-cols-[220px_1fr]">
      <div class="hidden lg:block">
        <ProductFilters
          v-model:min-price="filters.minPrice"
          v-model:max-price="filters.maxPrice"
          :categories="productsStore.categories"
          :active-category-slug="categorySlug"
        />
      </div>

      <div>
        <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p class="text-sm text-text-muted">
            {{ t('shop.resultsCount', { from: rangeFrom, to: rangeTo, total }) }}
          </p>
          <div class="flex items-center gap-3">
            <Button variant="outline" size="sm" class="lg:hidden" @click="mobileFiltersOpen = true">
              <SlidersHorizontal class="mr-1.5 h-4 w-4" />
              {{ t('shop.filtersButton') }}
            </Button>
            <ProductSortSelect v-model="filters.sort" />
          </div>
        </div>

        <ProductGrid :products="pagedProducts" :loading="productsStore.isLoading" />

        <div
          v-if="!productsStore.isLoading && total === 0"
          class="flex flex-col items-center gap-4 py-16 text-center"
        >
          <p class="text-text-muted">{{ t('shop.noResults') }}</p>
          <Button variant="outline" @click="clearFilters">{{ t('shop.clearFilters') }}</Button>
        </div>

        <Pagination
          v-if="total > 0"
          class="mt-10"
          :page="filters.page"
          :page-count="pageCount"
          @update:page="setPage"
        />
      </div>
    </div>

    <Sheet :open="mobileFiltersOpen" @update:open="mobileFiltersOpen = $event">
      <SheetContent side="left" :title="t('shop.filtersTitle')">
        <ProductFilters
          v-model:min-price="filters.minPrice"
          v-model:max-price="filters.maxPrice"
          :categories="productsStore.categories"
          :active-category-slug="categorySlug"
        />
      </SheetContent>
    </Sheet>
  </div>
</template>
