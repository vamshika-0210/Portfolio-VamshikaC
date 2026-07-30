<template>
  <section class="section-padding">
    <div class="container-main max-w-2xl mx-auto">
      <ScrollReveal>
        <div class="glass-card p-8 sm:p-10 text-center">
          <p class="eyebrow mb-3">Newsletter</p>
          <h2 class="text-2xl font-semibold text-text-primary mb-3">Stay Updated</h2>
          <p class="text-sm text-text-muted mb-6 max-w-md mx-auto">
            Get notified when I publish new articles on software engineering, backend systems, and more.
          </p>
          <div class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              disabled
              class="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-sm text-text-muted placeholder:text-text-muted/50 cursor-not-allowed"
            />
            <AppButton variant="primary" size="md" disabled>
              Coming Soon
            </AppButton>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
import AppButton from '@/components/ui/AppButton.vue'
export default { components: { ScrollReveal, AppButton } }
</script>
