import { onBeforeUnmount, onMounted, type Ref } from 'vue'

export function useFadeUp(target: Ref<HTMLElement | null>) {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (typeof window === 'undefined' || !target.value) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      target.value.classList.add('visible')
      return
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          target.value?.classList.add('visible')
          observer?.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(target.value)
  })

  onBeforeUnmount(() => observer?.disconnect())
}
