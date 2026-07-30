import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollReveal() {
  const elements = ref([])

  function observe(el) {
    if (!el) return
    elements.value.push(el)
  }

  let observer = null

  onMounted(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      elements.value.forEach((el) => el?.classList.add('reveal-visible'))
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    elements.value.forEach((el) => {
      if (el) {
        el.classList.add('reveal-hidden')
        observer.observe(el)
      }
    })
  })

  onUnmounted(() => {
    observer?.disconnect()
  })

  return { observe }
}

export function useScrollRevealRef() {
  const el = ref(null)

  onMounted(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!el.value) return

    if (prefersReducedMotion) {
      el.value.classList.add('reveal-visible')
      return
    }

    el.value.classList.add('reveal-hidden')

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    observer.observe(el.value)

    onUnmounted(() => observer.disconnect())
  })

  return el
}
