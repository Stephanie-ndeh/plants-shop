<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Leaf } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'

const { t } = useI18n()
</script>

<template>
  <div class="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center">
    <Leaf class="h-10 w-10 text-brand-primary" />
    <h1 class="font-heading text-3xl font-semibold text-text-primary">{{ t('notFound.title') }}</h1>
    <p class="text-text-muted">{{ t('notFound.message') }}</p>
    <Button as-child>
      <RouterLink :to="{ name: 'home' }">{{ t('notFound.cta') }}</RouterLink>
    </Button>
  </div>
</template>
