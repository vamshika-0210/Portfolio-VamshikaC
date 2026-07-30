<script setup>
import { computed } from 'vue'
import { blogPosts } from '@/content/blog'
import { useBlogFilter } from '@/composables/useBlogFilter'
import BlogHeaderSection from '@/sections/blog/BlogHeaderSection.vue'
import FeaturedArticleSection from '@/sections/blog/FeaturedArticleSection.vue'
import BlogCategoriesSection from '@/sections/blog/BlogCategoriesSection.vue'
import LatestArticlesSection from '@/sections/blog/LatestArticlesSection.vue'
import PopularArticlesSection from '@/sections/blog/PopularArticlesSection.vue'
import NewsletterSection from '@/sections/blog/NewsletterSection.vue'

const { activeCategory, setCategory, filteredPosts } = useBlogFilter(blogPosts)

const latestPosts = computed(() => {
  return filteredPosts()
    .filter((p) => !p.featured)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
})
</script>

<template>
  <div>
    <BlogHeaderSection />
    <FeaturedArticleSection />
    <BlogCategoriesSection
      :active-category="activeCategory"
      @update:category="setCategory"
    />
    <LatestArticlesSection :posts="latestPosts" />
    <PopularArticlesSection />
    <NewsletterSection />
  </div>
</template>
