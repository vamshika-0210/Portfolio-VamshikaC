<script setup>
import { philosophy } from '@/content/philosophy'
</script>

<template>
  <section class="section-padding bg-bg-secondary/30">
    <div class="container-main">
      <ScrollReveal>
        <AppSectionHeading
          eyebrow="Mindset"
          title="How I Think"
          subtitle="My approach to problem-solving, learning, and making engineering decisions."
          class="mb-12"
        />
      </ScrollReveal>

      <div class="grid gap-6 md:grid-cols-2">
        <ScrollReveal v-for="(item, i) in philosophy.howIThink" :key="i">
          <div class="relative pl-6 border-l-2 border-primary/30 py-2">
            <h3 class="text-base font-semibold text-text-primary mb-2">{{ item.title }}</h3>
            <p class="text-sm text-text-muted leading-relaxed">{{ item.description }}</p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
import AppSectionHeading from '@/components/ui/AppSectionHeading.vue'
export default { components: { ScrollReveal, AppSectionHeading } }
</script>
