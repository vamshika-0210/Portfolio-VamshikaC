<script setup>
import { skills } from '@/content/skills'
</script>

<template>
  <section class="section-padding">
    <div class="container-main">
      <ScrollReveal>
        <AppSectionHeading
          eyebrow="Skills"
          title="Technologies I Work With"
          subtitle="Languages, frameworks, and tools organized by domain."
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
