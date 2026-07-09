<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '@/stores/cart'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const { t } = useI18n()
const cartStore = useCartStore()
const code = ref('')
const status = ref<'idle' | 'success' | 'error'>('idle')

function apply() {
  if (!code.value) return
  status.value = cartStore.applyCoupon(code.value) ? 'success' : 'error'
}
</script>

<template>
  <form class="flex flex-col gap-2" @submit.prevent="apply">
    <div class="flex gap-2">
      <Input v-model="code" :placeholder="t('cart.couponPlaceholder')" />
      <Button type="submit" variant="outline" class="shrink-0">{{ t('cart.couponApply') }}</Button>
    </div>
    <p v-if="status === 'success'" class="text-xs text-success">{{ t('cart.couponApplied') }}</p>
    <p v-else-if="status === 'error'" class="text-xs text-danger">{{ t('cart.couponInvalid') }}</p>
  </form>
</template>
