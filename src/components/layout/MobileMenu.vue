<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useUiStore } from '@/stores/ui'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import LanguageSwitcher from './LanguageSwitcher.vue'

defineProps<{
  navLinks: { to: { name: string }; labelKey: string }[]
}>()

const { t } = useI18n()
const uiStore = useUiStore()
</script>

<template>
  <Sheet :open="uiStore.isMobileMenuOpen" @update:open="uiStore.toggleMobileMenu">
    <SheetContent side="left" :title="'Understory Rarities'">
      <nav class="flex flex-col gap-1">
        <RouterLink
          v-for="link in navLinks"
          :key="link.labelKey"
          :to="link.to"
          class="rounded-md px-3 py-3 text-base font-medium text-text-primary hover:bg-surface-sunken"
          @click="uiStore.toggleMobileMenu(false)"
        >
          {{ t(link.labelKey) }}
        </RouterLink>
      </nav>
      <div class="mt-6 border-t border-border pt-6">
        <LanguageSwitcher />
      </div>
    </SheetContent>
  </Sheet>
</template>
