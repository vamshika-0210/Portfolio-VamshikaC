<template>
  <section class="section-padding min-h-[60vh] flex items-center">
    <div class="container-main text-center">
      <p class="text-8xl font-bold text-white/[0.04] mb-4">404</p>
      <h1 class="text-3xl font-semibold text-text-primary mb-4">Page Not Found</h1>
      <p class="text-text-muted mb-8 max-w-md mx-auto">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <AppButton to="/" variant="primary">
        Back to Home
      </AppButton>
    </div>
  </section>
</template>

<script>
import AppButton from '@/components/ui/AppButton.vue'
export default { components: { AppButton } }
</script>
