<script setup>
import { philosophy } from '@/content/philosophy'
</script>

<template>
  <section class="section-padding">
    <div class="container-main">
      <ScrollReveal>
        <AppSectionHeading
          eyebrow="Philosophy"
          title="Engineering Principles"
          subtitle="The beliefs that guide how I approach software development."
          class="mb-12"
        />
      </ScrollReveal>

      <div class="grid gap-6 sm:grid-cols-2">
        <ScrollReveal v-for="(principle, i) in philosophy.principles" :key="i">
          <div class="glass-card p-6 card-hover h-full">
            <div class="flex items-start gap-4">
              <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary text-sm font-semibold flex-shrink-0">
                {{ String(i + 1).padStart(2, '0') }}
              </span>
              <div>
                <h3 class="text-base font-semibold text-text-primary mb-2">{{ principle.title }}</h3>
                <p class="text-sm text-text-muted leading-relaxed">{{ principle.description }}</p>
              </div>
            </div>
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
