<script setup>
import { experience } from '@/content/experience'
</script>

<template>
  <section class="section-padding bg-bg-secondary/30">
    <div class="container-main">
      <ScrollReveal>
        <AppSectionHeading
          eyebrow="Experience"
          title="Where I've Applied My Skills"
          subtitle="Academic projects and hands-on experience building real systems."
          class="mb-12"
        />
      </ScrollReveal>

      <div class="space-y-6 max-w-3xl">
        <ScrollReveal v-for="item in experience" :key="item.id">
          <div class="glass-card p-6 card-hover">
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
              <div>
                <h3 class="text-base font-semibold text-text-primary">{{ item.role }}</h3>
                <p class="text-sm text-primary">{{ item.organization }}</p>
              </div>
              <AppBadge variant="muted">{{ item.period }}</AppBadge>
            </div>
            <p class="text-sm text-text-muted leading-relaxed mb-4">{{ item.description }}</p>
            <ul class="space-y-2">
              <li
                v-for="(highlight, i) in item.highlights"
                :key="i"
                class="flex items-start gap-2 text-sm text-text-muted"
              >
                <span class="mt-1.5 h-1 w-1 rounded-full bg-primary flex-shrink-0" />
                {{ highlight }}
              </li>
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
import AppSectionHeading from '@/components/ui/AppSectionHeading.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
export default {
  components: { ScrollReveal, AppSectionHeading, AppBadge },
}
</script>
