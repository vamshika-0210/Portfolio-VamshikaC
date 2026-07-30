<script setup>
defineProps({
  posts: { type: Array, required: true },
})
</script>

<template>
  <section class="section-padding pt-0">
    <div class="container-main">
      <ScrollReveal>
        <h2 class="text-xl font-semibold text-text-primary mb-8">Latest Articles</h2>
      </ScrollReveal>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ScrollReveal v-for="post in posts" :key="post.slug">
          <BlogCard :post="post" />
        </ScrollReveal>
      </div>
      <p v-if="posts.length === 0" class="text-center text-text-muted py-12">
        No articles found in this category.
      </p>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
import BlogCard from '@/components/blog/BlogCard.vue'
export default { components: { ScrollReveal, BlogCard } }
</script>
