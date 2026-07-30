<template>
  <section class="section-padding pt-8">
    <div class="container-main">
      <ScrollReveal>
        <AppSectionHeading
          eyebrow="Writing"
          title="Blog"
          subtitle="Thoughts on software engineering, backend systems, and the craft of building software."
        />
      </ScrollReveal>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
import AppSectionHeading from '@/components/ui/AppSectionHeading.vue'
export default { components: { ScrollReveal, AppSectionHeading } }
</script>
