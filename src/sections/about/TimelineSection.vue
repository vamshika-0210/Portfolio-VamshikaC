<script setup>
import { ref } from 'vue'
import { timeline } from '@/content/timeline'

const activeId = ref(timeline[0].id)

const typeColors = {
  milestone: 'bg-primary',
  project: 'bg-accent',
  education: 'bg-emerald-400',
}
</script>

<template>
  <section class="section-padding bg-bg-secondary/30">
    <div class="container-main">
      <ScrollReveal>
        <AppSectionHeading
          eyebrow="Timeline"
          title="Growth & Milestones"
          subtitle="Key moments that shaped my path as a software engineer."
          class="mb-12"
        />
      </ScrollReveal>

      <div class="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <!-- Timeline List -->
        <ScrollReveal>
          <div class="space-y-2">
            <button
              v-for="item in timeline"
              :key="item.id"
              class="w-full text-left p-4 rounded-xl transition-all duration-300 focus-ring"
              :class="activeId === item.id
                ? 'bg-white/[0.06] border border-white/[0.1]'
                : 'hover:bg-white/[0.03] border border-transparent'"
              @click="activeId = item.id"
            >
              <div class="flex items-center gap-3">
                <span
                  class="h-2 w-2 rounded-full flex-shrink-0 transition-colors duration-300"
                  :class="activeId === item.id ? typeColors[item.type] : 'bg-white/20'"
                />
                <span class="text-xs text-text-muted font-medium">{{ item.year }}</span>
                <span
                  class="text-sm font-medium transition-colors duration-300"
                  :class="activeId === item.id ? 'text-text-primary' : 'text-text-muted'"
                >
                  {{ item.title }}
                </span>
              </div>
            </button>
          </div>
        </ScrollReveal>

        <!-- Active Detail -->
        <ScrollReveal>
          <div class="glass-card p-6 sm:p-8 h-full">
            <template v-for="item in timeline" :key="item.id">
              <div v-if="activeId === item.id" class="animate-fade-in">
                <div class="flex items-center gap-3 mb-4">
                  <AppBadge :variant="item.type === 'education' ? 'success' : 'primary'">
                    {{ item.year }}
                  </AppBadge>
                  <span class="text-xs text-text-muted capitalize">{{ item.type }}</span>
                </div>
                <h3 class="text-xl font-semibold text-text-primary mb-3">{{ item.title }}</h3>
                <p class="prose-muted">{{ item.description }}</p>
              </div>
            </template>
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
