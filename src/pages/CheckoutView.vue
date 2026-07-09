<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '@/stores/cart'
import { useCheckout } from '@/composables/useCheckout'
import CheckoutBillingForm from '@/components/checkout/CheckoutBillingForm.vue'
import CheckoutShippingMethod from '@/components/checkout/CheckoutShippingMethod.vue'
import CheckoutPaymentStep from '@/components/checkout/CheckoutPaymentStep.vue'
import CheckoutOrderSummary from '@/components/checkout/CheckoutOrderSummary.vue'
import { Button } from '@/components/ui/button'

const { t } = useI18n()
const router = useRouter()
const cartStore = useCartStore()
const { state, placeOrder } = useCheckout()

onMounted(() => {
  if (cartStore.isEmpty) router.replace({ name: 'cart' })
})
</script>

<template>
  <div v-if="!cartStore.isEmpty">
    <h1 class="mb-8 font-heading text-3xl font-semibold text-text-primary">
      {{ t('checkout.title') }}
    </h1>

    <form class="grid gap-10 lg:grid-cols-[1fr_360px]" @submit.prevent="placeOrder">
      <div class="flex flex-col gap-10">
        <CheckoutBillingForm v-model="state.billing" />
        <CheckoutShippingMethod v-model="state.shippingMethod" />
        <CheckoutPaymentStep v-model:payment-method="state.paymentMethod" />

        <p v-if="state.error" class="text-sm text-danger">{{ state.error }}</p>

        <Button type="submit" size="lg" :disabled="state.isLoading">
          {{ state.isLoading ? t('checkout.placingOrder') : t('checkout.placeOrder') }}
        </Button>
      </div>

      <CheckoutOrderSummary
        :shipping-rate="state.shippingRate"
        :shipping-method="state.shippingMethod"
      />
    </form>
  </div>
</template>
