<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  tag: { type: String, default: 'div' },
})

const el = ref(null)

onMounted(() => {
  if (!el.value) return
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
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
</script>

<template>
  <component :is="tag" ref="el">
    <slot />
  </component>
</template>
