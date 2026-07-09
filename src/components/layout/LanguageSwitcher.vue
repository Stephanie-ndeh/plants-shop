<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ChevronDown } from 'lucide-vue-next'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { setLocale, type SupportedLocale } from '@/i18n'

const { t, locale } = useI18n()

const languages: { value: SupportedLocale; label: string; flag: string }[] = [
  { value: 'en', label: 'English', flag: '🇺🇸' },
  { value: 'fr', label: 'Français', flag: '🇫🇷' },
  { value: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { value: 'pt', label: 'Português', flag: '🇵🇹' },
  { value: 'es', label: 'Español', flag: '🇪🇸' },
]

const activeLanguage = computed(
  () => languages.find((lang) => lang.value === locale.value) ?? languages[0],
)

function onSelect(value: unknown) {
  setLocale(value as SupportedLocale)
}
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <button
        type="button"
        class="flex items-center gap-1.5 rounded-md px-2.5 py-2 text-sm font-medium text-text-primary hover:bg-surface-sunken"
        :aria-label="t('common.language')"
      >
        <span aria-hidden="true">{{ activeLanguage.flag }}</span>
        <span>{{ activeLanguage.value.toUpperCase() }}</span>
        <ChevronDown class="h-3.5 w-3.5 text-text-muted" />
      </button>
    </DropdownMenuTrigger>

    <DropdownMenuContent>
      <DropdownMenuRadioGroup :model-value="locale" @update:model-value="onSelect">
        <DropdownMenuRadioItem v-for="lang in languages" :key="lang.value" :value="lang.value">
          <span aria-hidden="true">{{ lang.flag }}</span>
          <span>{{ lang.label }}</span>
        </DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
