<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import CheckoutLayout from '@/layouts/CheckoutLayout.vue'
import ToastContainer from '@/components/layout/ToastContainer.vue'

const route = useRoute()

const layouts = {
  default: DefaultLayout,
  checkout: CheckoutLayout,
}

const layoutComponent = computed(() => layouts[route.meta.layout ?? 'default'])
</script>

<template>
  <component :is="layoutComponent">
    <RouterView />
  </component>
  <ToastContainer />
</template>
