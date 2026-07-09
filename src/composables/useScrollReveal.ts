import { onBeforeUnmount, onMounted, type Ref } from 'vue'

export function useScrollReveal(
  container: Ref<HTMLElement | null>,
  itemSelector = '.stagger-item',
) {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (typeof window === 'undefined' || !container.value) return

    const items = Array.from(container.value.querySelectorAll<HTMLElement>(itemSelector))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    items.forEach((item, index) => {
      item.style.setProperty('--delay', `${index * 0.08}s`)
      if (reducedMotion) item.classList.add('visible')
    })

    if (reducedMotion) return

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 },
    )
    items.forEach((item) => observer?.observe(item))
  })

  onBeforeUnmount(() => observer?.disconnect())
}
