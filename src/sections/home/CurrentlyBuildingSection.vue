<script setup>
import { currentlyBuilding } from '@/content/currentlyBuilding'
</script>

<template>
  <section class="section-padding bg-bg-secondary/30">
    <div class="container-main">
      <ScrollReveal>
        <AppSectionHeading
          eyebrow="Now"
          title="What I'm Working On"
          subtitle="Active projects and areas of focus that shape my growth as an engineer."
          class="mb-12"
        />
      </ScrollReveal>

      <div class="grid gap-6 md:grid-cols-2">
        <ScrollReveal v-for="item in currentlyBuilding" :key="item.id">
          <div class="glass-card p-6 card-hover h-full">
            <div class="flex items-start justify-between gap-4 mb-4">
              <h3 class="text-lg font-semibold text-text-primary">{{ item.title }}</h3>
              <AppBadge variant="primary">{{ item.status }}</AppBadge>
            </div>
            <p class="text-sm text-text-muted leading-relaxed mb-5">{{ item.description }}</p>
            <div class="flex flex-wrap gap-2 mb-4">
              <AppTag v-for="tech in item.techStack" :key="tech">{{ tech }}</AppTag>
            </div>
            <p class="text-xs text-text-muted/60">Updated {{ item.updatedAt }}</p>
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
import AppTag from '@/components/ui/AppTag.vue'
export default {
  components: { ScrollReveal, AppSectionHeading, AppBadge, AppTag },
}
</script>
