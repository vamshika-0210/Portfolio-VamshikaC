<script setup>
import { site } from '@/content/site'
import { socialLinks } from '@/content/social'
</script>

<template>
  <section class="section-padding min-h-[90vh] flex items-center">
    <div class="container-main w-full">
      <ScrollReveal>
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <!-- Left: Hero Content -->
          <div>
            <AvailabilityBadge class="mb-6" />
            <h1 class="text-gradient mb-6">
              {{ site.headline }}
            </h1>
            <p class="prose-muted mb-4 max-w-xl">
              {{ site.subtitle }}
            </p>
            <p class="text-sm text-text-muted mb-8 flex items-center gap-2">
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {{ site.location }}
            </p>
            <div class="flex flex-wrap gap-3 mb-8">
              <AppButton to="/projects" variant="primary" size="lg">
                View Projects
              </AppButton>
              <AppButton to="/contact" variant="outline" size="lg">
                Get in Touch
              </AppButton>
              <AppButton
                v-if="site.resume.available"
                :href="site.resume.url"
                variant="ghost"
                size="lg"
              >
                Resume
              </AppButton>
            </div>
            <SocialLinks />
          </div>

          <!-- Terminal Widget -->
          <div class="mt-8 lg:mt-0">
            <DeveloperTerminal />
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
import AvailabilityBadge from '@/components/shared/AvailabilityBadge.vue'
import SocialLinks from '@/components/shared/SocialLinks.vue'
import DeveloperTerminal from '@/components/widgets/DeveloperTerminal.vue'
import AppButton from '@/components/ui/AppButton.vue'
export default {
  components: { ScrollReveal, AvailabilityBadge, SocialLinks, DeveloperTerminal, AppButton },
}
</script>
