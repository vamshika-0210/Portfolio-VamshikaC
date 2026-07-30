<template>
  <div class="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <AnimatedGrid />
    <AuroraGlow />
  </div>
</template>

<script setup>
import AnimatedGrid from '@/components/effects/AnimatedGrid.vue'
import AuroraGlow from '@/components/effects/AuroraGlow.vue'
</script>
