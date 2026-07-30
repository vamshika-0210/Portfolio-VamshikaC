<script setup>
import { journey } from '@/content/experience'
import { site } from '@/content/site'
</script>

<template>
  <section class="section-padding pt-8">
    <div class="container-main max-w-3xl">
      <ScrollReveal>
        <p class="eyebrow mb-4">My Journey</p>
        <h1 class="text-gradient mb-6">
          Hi, I'm {{ site.name.split(' ')[0] }}.
        </h1>
        <p class="text-xl text-text-primary font-medium mb-8 leading-relaxed">
          {{ journey.intro }}
        </p>
        <div class="space-y-5">
          <p
            v-for="(paragraph, i) in journey.story"
            :key="i"
            class="prose-muted"
          >
            {{ paragraph }}
          </p>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
export default { components: { ScrollReveal } }
</script>
