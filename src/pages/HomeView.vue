<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import HomeHero from '@/components/home/HomeHero.vue'
import HomeCategoryHighlights from '@/components/home/HomeCategoryHighlights.vue'
import HomeFeaturedProducts from '@/components/home/HomeFeaturedProducts.vue'
import HomePromoBanner from '@/components/home/HomePromoBanner.vue'
import HomeServiceHighlights from '@/components/home/HomeServiceHighlights.vue'
import HomeProductSpotlight from '@/components/home/HomeProductSpotlight.vue'

const productsStore = useProductsStore()

onMounted(() => productsStore.init())

const featuredProducts = computed(() =>
  productsStore.products.filter((product) => product.isFeatured).slice(0, 4),
)
</script>

<template>
  <div>
    <HomeHero />
    <HomeCategoryHighlights />
    <HomeFeaturedProducts :products="featuredProducts" :loading="productsStore.isLoading" />
    <HomePromoBanner />
    <HomeServiceHighlights />
    <HomeProductSpotlight
      title="Rare Anthurium, Grown for Collectors"
      description="Velvet-leafed Anthurium crystallinum and warocqueanum, established and ready to thrive in your home."
      image="https://placehold.co/900x700/2f6b3a/f6f3ec?text=Rare+Anthurium"
      category-slug="rare-anthurium"
    />
    <HomeProductSpotlight
      title="Variegated Succulents & Trailing Vines"
      description="Delicate, sun-loving succulents with striking pink and cream variegation."
      image="https://placehold.co/900x700/b5654a/f6f3ec?text=Variegated+Succulents"
      category-slug="variegated-succulents"
      reverse
    />
  </div>
</template>
