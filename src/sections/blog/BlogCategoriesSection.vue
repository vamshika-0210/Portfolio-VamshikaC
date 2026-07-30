<script setup>
import { blogCategories } from '@/content/blog'

const props = defineProps({
  activeCategory: { type: String, default: 'all' },
})

const emit = defineEmits(['update:category'])
</script>

<template>
  <section class="section-padding pt-0 pb-8">
    <div class="container-main">
      <ScrollReveal>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in blogCategories"
            :key="cat.id"
            class="px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200 focus-ring"
            :class="activeCategory === cat.id
              ? 'bg-primary/10 text-primary border border-primary/20'
              : 'text-text-muted hover:text-text-primary hover:bg-white/[0.04] border border-transparent'"
            @click="emit('update:category', cat.id)"
          >
            {{ cat.label }}
          </button>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
export default { components: { ScrollReveal } }
</script>
