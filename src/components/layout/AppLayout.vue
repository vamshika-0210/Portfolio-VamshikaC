<template>
  <div class="relative min-h-screen flex flex-col">
    <AppBackground />
    <MouseGlow />
    <AppNavbar />
    <main class="relative z-10 flex-1">
      <AppBreadcrumb />
      <AppPageTransition />
    </main>
    <AppFooter class="relative z-10" />
  </div>
</template>

<script setup>
import AppBackground from './AppBackground.vue'
import AppNavbar from './AppNavbar.vue'
import AppFooter from './AppFooter.vue'
import AppBreadcrumb from '@/components/ui/AppBreadcrumb.vue'
import AppPageTransition from './AppPageTransition.vue'
import MouseGlow from '@/components/effects/MouseGlow.vue'
</script>
