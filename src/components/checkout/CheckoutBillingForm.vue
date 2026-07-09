<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { COUNTRY_OPTIONS } from '@/data/countries'
import type { BillingShippingDetails } from '@/types'

const model = defineModel<BillingShippingDetails>({ required: true })

const { t } = useI18n()
</script>

<template>
  <div class="flex flex-col gap-4">
    <h2 class="font-heading text-lg font-semibold text-text-primary">
      {{ t('checkout.billingTitle') }}
    </h2>

    <div class="grid gap-4 sm:grid-cols-2">
      <div class="sm:col-span-2">
        <Label for="fullName">{{ t('checkout.fullName') }}</Label>
        <Input id="fullName" v-model="model.fullName" required class="mt-1.5" />
      </div>
      <div>
        <Label for="email">{{ t('checkout.email') }}</Label>
        <Input id="email" v-model="model.email" type="email" required class="mt-1.5" />
      </div>
      <div>
        <Label for="phone">{{ t('checkout.phone') }}</Label>
        <Input id="phone" v-model="model.phone" type="tel" required class="mt-1.5" />
      </div>
      <div class="sm:col-span-2">
        <Label for="address">{{ t('checkout.address') }}</Label>
        <Input id="address" v-model="model.address" required class="mt-1.5" />
      </div>
      <div>
        <Label for="city">{{ t('checkout.city') }}</Label>
        <Input id="city" v-model="model.city" required class="mt-1.5" />
      </div>
      <div>
        <Label for="state">{{ t('checkout.state') }}</Label>
        <Input id="state" v-model="model.state" required class="mt-1.5" />
      </div>
      <div>
        <Label for="zip">{{ t('checkout.zip') }}</Label>
        <Input id="zip" v-model="model.zip" required class="mt-1.5" />
      </div>
      <div>
        <Label for="country">{{ t('checkout.country') }}</Label>
        <Select
          id="country"
          v-model="model.country"
          :options="COUNTRY_OPTIONS"
          :placeholder="t('checkout.countryPlaceholder')"
          required
          class="mt-1.5"
        />
      </div>
    </div>
  </div>
</template>
