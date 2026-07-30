<script setup>
import { featuredPost } from '@/content/blog'
</script>

<template>
  <section v-if="featuredPost" class="section-padding pt-0">
    <div class="container-main">
      <ScrollReveal>
        <BlogCard :post="featuredPost" featured />
      </ScrollReveal>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
import BlogCard from '@/components/blog/BlogCard.vue'
export default { components: { ScrollReveal, BlogCard } }
</script>
