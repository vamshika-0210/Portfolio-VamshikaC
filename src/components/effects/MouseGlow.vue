<script setup>
import { useMousePosition } from '@/composables/useMousePosition'

const { x, y, isDesktop } = useMousePosition()
</script>

<template>
  <div
    v-if="isDesktop"
    class="pointer-events-none fixed z-[1] h-[500px] w-[500px] rounded-full opacity-[0.04] blur-[100px] transition-transform duration-500 ease-out"
    :style="{
      background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
      left: `${x - 250}px`,
      top: `${y - 250}px`,
    }"
  />
</template>
