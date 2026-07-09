<script setup lang="ts">
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import Breadcrumb from '@/components/layout/Breadcrumb.vue'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useToast } from '@/composables/useToast'

const { t } = useI18n()
const { toast } = useToast()

const form = reactive({ name: '', email: '', message: '' })

function submit() {
  toast(t('contact.toastSuccess'))
  form.name = ''
  form.email = ''
  form.message = ''
}
</script>

<template>
  <div class="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
    <Breadcrumb
      :items="[
        { label: t('shop.breadcrumbHome'), to: { name: 'home' } },
        { label: t('contact.breadcrumb') },
      ]"
      class="mb-6"
    />
    <h1 class="mb-2 font-heading text-3xl font-semibold text-text-primary">
      {{ t('contact.title') }}
    </h1>
    <p class="mb-8 text-text-muted">{{ t('contact.subtitle') }}</p>

    <form class="flex flex-col gap-4" @submit.prevent="submit">
      <div>
        <Label for="name">{{ t('contact.nameLabel') }}</Label>
        <Input id="name" v-model="form.name" required class="mt-1.5" />
      </div>
      <div>
        <Label for="email">{{ t('contact.emailLabel') }}</Label>
        <Input id="email" v-model="form.email" type="email" required class="mt-1.5" />
      </div>
      <div>
        <Label for="message">{{ t('contact.messageLabel') }}</Label>
        <textarea
          id="message"
          v-model="form.message"
          rows="5"
          required
          class="mt-1.5 w-full rounded-md border border-border-strong bg-surface-alt px-3 py-2 text-base text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        />
      </div>
      <Button type="submit" class="self-start">{{ t('contact.send') }}</Button>
    </form>
  </div>
</template>
