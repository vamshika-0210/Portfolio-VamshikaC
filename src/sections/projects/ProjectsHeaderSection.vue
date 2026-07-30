<template>
  <section class="section-padding pt-8">
    <div class="container-main">
      <ScrollReveal>
        <AppSectionHeading
          eyebrow="Portfolio"
          title="Selected Projects"
          subtitle="Engineering work that demonstrates my approach to building reliable, scalable software."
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
