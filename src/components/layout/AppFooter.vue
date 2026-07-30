<script setup>
import { site } from '@/content/site'
import { socialLinks } from '@/content/social'
</script>

<template>
  <footer class="border-t border-white/[0.06] bg-bg-secondary/40">
    <div class="container-main py-12 sm:py-16">
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
        <div>
          <p class="text-sm font-semibold text-text-primary mb-1">{{ site.name }}</p>
          <p class="text-sm text-text-muted">{{ site.title }} · {{ site.location }}</p>
        </div>
        <SocialLinks />
      </div>
      <AppDivider class="my-8" />
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-text-muted">
        <p>&copy; {{ new Date().getFullYear() }} {{ site.name }}. All rights reserved.</p>
        <p class="flex items-center gap-4">
          <a
            v-for="link in socialLinks"
            :key="link.label"
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-text-primary transition-colors duration-200"
          >
            {{ link.label }}
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>

<script>
import SocialLinks from '@/components/shared/SocialLinks.vue'
import AppDivider from '@/components/ui/AppDivider.vue'
export default { components: { SocialLinks, AppDivider } }
</script>
