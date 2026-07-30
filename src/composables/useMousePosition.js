import { ref, onMounted, onUnmounted } from 'vue'

export function useMousePosition() {
  const x = ref(0)
  const y = ref(0)
  const isDesktop = ref(false)

  function handleMouseMove(e) {
    x.value = e.clientX
    y.value = e.clientY
  }

  onMounted(() => {
    isDesktop.value = window.matchMedia('(min-width: 1024px)').matches
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isDesktop.value) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true })
    }
  })

  onUnmounted(() => {
    window.removeEventListener('mousemove', handleMouseMove)
  })

  return { x, y, isDesktop }
}
