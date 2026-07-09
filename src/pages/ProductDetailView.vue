<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import { useToast } from '@/composables/useToast'
import { getRelatedProducts, getReviewsForProduct } from '@/services/productService'
import Breadcrumb from '@/components/layout/Breadcrumb.vue'
import ProductImageGallery from '@/components/product/ProductImageGallery.vue'
import VariantSelector from '@/components/product/VariantSelector.vue'
import QuantitySelector from '@/components/product/QuantitySelector.vue'
import ProductTabs from '@/components/product/ProductTabs.vue'
import RelatedProductsCarousel from '@/components/product/RelatedProductsCarousel.vue'
import StarRating from '@/components/review/StarRating.vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatUSD } from '@/utils/format/currency'
import type { Product, Review } from '@/types'

const route = useRoute()
const { t } = useI18n()
const productsStore = useProductsStore()
const cartStore = useCartStore()
const { toast } = useToast()

const relatedProducts = ref<Product[]>([])
const productReviews = ref<Review[]>([])
const selectedVariantId = ref('')
const quantity = ref(1)

const product = computed(() => productsStore.getProductBySlug(route.params.slug as string))

const selectedVariant = computed(() =>
  product.value?.variants.find((variant) => variant.id === selectedVariantId.value),
)

async function loadDetail() {
  if (!productsStore.products.length) await productsStore.init()
  if (!product.value) return

  selectedVariantId.value = product.value.variants[0].id
  quantity.value = 1

  const [related, reviews] = await Promise.all([
    getRelatedProducts(product.value),
    getReviewsForProduct(product.value.id),
  ])
  relatedProducts.value = related
  productReviews.value = reviews
}

onMounted(loadDetail)
watch(() => route.params.slug, loadDetail)

function addToCart() {
  if (!product.value || !selectedVariant.value) return
  cartStore.addItem({
    productId: product.value.id,
    variantId: selectedVariant.value.id,
    slug: product.value.slug,
    name: product.value.name,
    image: product.value.images[0],
    variantLabel: selectedVariant.value.label,
    unitPrice: selectedVariant.value.price,
    quantity: quantity.value,
  })
  toast(t('product.addedToCart'))
}
</script>

<template>
  <div v-if="productsStore.isLoading" class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <div class="grid gap-10 lg:grid-cols-2">
      <div class="skeleton aspect-square rounded-xl" />
      <div class="flex flex-col gap-4">
        <div class="skeleton h-8 w-3/4 rounded-md" />
        <div class="skeleton h-6 w-1/3 rounded-md" />
        <div class="skeleton h-24 w-full rounded-md" />
        <div class="skeleton h-11 w-full rounded-md" />
      </div>
    </div>
  </div>

  <div
    v-else-if="!product"
    class="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-24 text-center sm:px-6 lg:px-8"
  >
    <h1 class="font-heading text-2xl font-semibold text-text-primary">
      {{ t('product.notFoundTitle') }}
    </h1>
    <p class="max-w-md text-sm text-text-muted">{{ t('product.notFoundMessage') }}</p>
    <Button as-child>
      <RouterLink :to="{ name: 'shop' }">{{ t('product.notFoundCta') }}</RouterLink>
    </Button>
  </div>

  <div v-else class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('shop.breadcrumbHome'), to: { name: 'home' } },
        { label: t('shop.breadcrumbShop'), to: { name: 'shop' } },
        { label: product.name },
      ]"
      class="mb-6"
    />

    <div class="grid gap-10 lg:grid-cols-2">
      <ProductImageGallery :images="product.images" :alt="product.name" />

      <div>
        <div class="mb-2 flex items-center gap-2">
          <Badge v-if="product.isLimitedAvailability" variant="accent">Limited</Badge>
        </div>
        <h1 class="font-heading text-3xl font-semibold text-text-primary">{{ product.name }}</h1>

        <div class="mt-2 flex items-center gap-2">
          <StarRating :rating="product.rating" />
          <span class="text-sm text-text-muted">{{
            t('product.reviewsCount', { count: productReviews.length })
          }}</span>
        </div>

        <p
          v-if="selectedVariant"
          class="mt-4 font-heading text-2xl font-semibold text-text-primary"
        >
          {{ formatUSD(selectedVariant.price) }}
        </p>
        <p class="mt-1 text-xs text-text-muted">{{ t('product.freeShipping') }}</p>

        <p class="mt-4 text-sm text-text-muted">{{ product.shortDescription }}</p>

        <div class="mt-6 flex flex-col gap-4">
          <VariantSelector v-model="selectedVariantId" :variants="product.variants" />

          <div class="flex items-end gap-3">
            <div>
              <label class="mb-1.5 block text-sm font-medium text-text-primary">
                {{ t('product.quantity') }}
              </label>
              <QuantitySelector v-model="quantity" />
            </div>
            <Button size="lg" class="flex-1" @click="addToCart">{{
              t('product.addToCart')
            }}</Button>
          </div>
        </div>

        <dl class="mt-8 flex flex-col gap-1 text-xs text-text-muted">
          <div class="flex gap-2">
            <dt class="font-medium">{{ t('product.sku') }}:</dt>
            <dd>{{ product.sku }}</dd>
          </div>
          <div class="flex gap-2">
            <dt class="font-medium">{{ t('product.tags') }}:</dt>
            <dd>{{ product.tags.join(', ') }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <ProductTabs :product="product" :reviews="productReviews" />
    <RelatedProductsCarousel :products="relatedProducts" />
  </div>
</template>
