<script setup>
import { formatDate } from '@/utils/date'

defineProps({
  post: { type: Object, required: true },
  featured: { type: Boolean, default: false },
})
</script>

<template>
  <article
    class="glass-card overflow-hidden card-hover group cursor-default"
    :class="featured ? 'sm:flex' : ''"
  >
    <div
      class="relative overflow-hidden"
      :class="featured ? 'sm:w-2/5 h-48 sm:h-auto' : 'h-36'"
      :style="{
        background: post.category === 'technical'
          ? 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(99,102,241,0.15))'
          : 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(59,130,246,0.1))',
      }"
    >
      <div class="absolute inset-0 flex items-center justify-center">
        <span class="text-4xl opacity-20">{{ post.category === 'technical' ? '{}' : '✦' }}</span>
      </div>
      <div v-if="featured" class="absolute top-4 left-4">
        <AppBadge variant="primary">Featured</AppBadge>
      </div>
    </div>

    <div :class="featured ? 'sm:w-3/5 p-6 sm:p-8' : 'p-5'">
      <div class="flex items-center gap-3 mb-3">
        <AppBadge :variant="post.category === 'technical' ? 'primary' : 'muted'">
          {{ post.category === 'technical' ? 'Technical' : 'Non-Technical' }}
        </AppBadge>
        <span class="text-xs text-text-muted">{{ formatDate(post.publishedAt) }}</span>
        <ReadingTime :minutes="post.readingTime" />
      </div>
      <h3
        class="font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors duration-200"
        :class="featured ? 'text-xl sm:text-2xl' : 'text-base'"
      >
        {{ post.title }}
      </h3>
      <p class="text-sm text-text-muted leading-relaxed" :class="featured ? 'line-clamp-3' : 'line-clamp-2'">
        {{ post.excerpt }}
      </p>
      <p class="mt-4 text-xs text-text-muted/60">Full article — coming soon</p>
    </div>
  </article>
</template>

<script>
import AppBadge from '@/components/ui/AppBadge.vue'
import ReadingTime from '@/components/shared/ReadingTime.vue'
export default { components: { AppBadge, ReadingTime } }
</script>
