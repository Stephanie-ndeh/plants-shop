<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useToast } from '@/composables/useToast'

const { t } = useI18n()
const { toast } = useToast()
const email = ref('')

function subscribe() {
  if (!email.value) return
  toast('Subscribed! Check your inbox soon.')
  email.value = ''
}
</script>

<template>
  <div class="border-b border-border bg-brand-primary">
    <div
      class="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6 lg:px-8"
    >
      <h3 class="font-heading text-xl font-semibold text-text-inverse">
        {{ t('footer.newsletterTitle') }}
      </h3>
      <p class="max-w-md text-sm text-text-inverse/80">{{ t('footer.newsletterSubtitle') }}</p>
      <form class="flex w-full max-w-md flex-col gap-2 sm:flex-row" @submit.prevent="subscribe">
        <Input
          v-model="email"
          type="email"
          required
          :placeholder="t('footer.newsletterPlaceholder')"
          class="bg-surface-alt"
        />
        <Button type="submit" variant="secondary" class="shrink-0">
          {{ t('footer.newsletterCta') }}
        </Button>
      </form>
    </div>
  </div>
</template>
