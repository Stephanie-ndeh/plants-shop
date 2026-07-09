import { useUiStore } from '@/stores/ui'
import type { Toast } from '@/stores/ui'

export function useToast() {
  const uiStore = useUiStore()

  function toast(message: string, variant: Toast['variant'] = 'success') {
    uiStore.addToast(message, variant)
  }

  return { toast }
}
