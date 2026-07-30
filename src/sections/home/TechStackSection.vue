<script setup>
import { skills } from '@/content/skills'
</script>

<template>
  <section class="section-padding bg-bg-secondary/30">
    <div class="container-main">
      <ScrollReveal>
        <AppSectionHeading
          eyebrow="Stack"
          title="Technologies & Tools"
          subtitle="The languages, frameworks, and tools I use to build software."
          class="mb-12"
        />
      </ScrollReveal>
      <ScrollReveal>
        <TechStackGrid :skills="skills" />
      </ScrollReveal>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
import AppSectionHeading from '@/components/ui/AppSectionHeading.vue'
import TechStackGrid from '@/components/shared/TechStackGrid.vue'
export default {
  components: { ScrollReveal, AppSectionHeading, TechStackGrid },
}
</script>
