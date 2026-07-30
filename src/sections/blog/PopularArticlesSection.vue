<script setup>
import { popularPosts } from '@/content/blog'
</script>

<template>
  <section class="section-padding bg-bg-secondary/30">
    <div class="container-main">
      <ScrollReveal>
        <h2 class="text-xl font-semibold text-text-primary mb-2">Popular Articles</h2>
        <p class="text-sm text-text-muted mb-8">Most read articles — curated picks for now.</p>
      </ScrollReveal>
      <div class="grid gap-6 sm:grid-cols-2">
        <ScrollReveal v-for="post in popularPosts" :key="post.slug">
          <BlogCard :post="post" />
        </ScrollReveal>
      </div>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
import BlogCard from '@/components/blog/BlogCard.vue'
export default { components: { ScrollReveal, BlogCard } }
</script>
