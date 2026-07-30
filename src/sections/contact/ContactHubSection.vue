<script setup>
import { site } from '@/content/site'
import { social } from '@/content/social'

const contactItems = [
  {
    id: 'email',
    label: 'Email',
    value: site.email ? site.email.replace('mailto:', '') : 'Coming soon',
    href: site.email,
    icon: 'mail',
    available: !!site.email,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: social.github.username,
    href: social.github.url,
    icon: 'github',
    available: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: social.linkedin.username,
    href: social.linkedin.url,
    icon: 'linkedin',
    available: true,
  },
  {
    id: 'resume',
    label: 'Resume',
    value: site.resume.available ? 'Download PDF' : 'Coming soon',
    href: site.resume.available ? site.resume.url : null,
    icon: 'file',
    available: site.resume.available,
  },
  {
    id: 'location',
    label: 'Location',
    value: site.location,
    href: null,
    icon: 'location',
    available: true,
  },
]

const icons = {
  mail: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  github: 'M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-1.125-.585-1.23-.585-1.23-1.185 0-.81.735-1.185 1.23-1.185 1.14 0 1.935 1.185 2.43 1.815.72.99 1.395 1.185 2.25 1.185.855 0 1.23-.39 1.23-1.185 0-.6-.105-.6-1.23-1.185-.51-.285-1.095-1.35-1.23-1.695-.24-.675-1.02-1.965-4.035-1.41 0-1.005-.015-1.95-.015-2.235 0-.315.225-.675.825-.57C20.565 21.795 24 17.31 24 12 24 5.37 18.63 0 12 0z',
  linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  file: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  location: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
}
</script>

<template>
  <section class="section-padding pt-8">
    <div class="container-main max-w-4xl mx-auto">
      <ScrollReveal>
        <div class="text-center mb-12">
          <AvailabilityBadge class="mb-6" />
          <h1 class="text-gradient mb-4">Let's Connect</h1>
          <p class="prose-muted max-w-lg mx-auto">
            I'm always open to discussing software engineering opportunities, collaborations, and interesting problems.
          </p>
        </div>
      </ScrollReveal>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ScrollReveal v-for="item in contactItems" :key="item.id">
          <component
            :is="item.href && item.available ? 'a' : 'div'"
            :href="item.href && item.available ? item.href : undefined"
            :target="item.href && item.available && item.id !== 'resume' ? '_blank' : undefined"
            :rel="item.href && item.available && item.id !== 'resume' ? 'noopener noreferrer' : undefined"
            :download="item.id === 'resume' && item.available ? true : undefined"
            class="glass-card p-6 card-hover flex flex-col gap-4 h-full"
            :class="item.href && item.available ? 'cursor-pointer' : 'cursor-default'"
          >
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
              <svg class="h-5 w-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  v-if="item.icon !== 'github' && item.icon !== 'linkedin'"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  :d="icons[item.icon]"
                />
                <path v-else fill="currentColor" :d="icons[item.icon]" />
              </svg>
            </div>
            <div>
              <p class="text-xs text-text-muted uppercase tracking-wide mb-1">{{ item.label }}</p>
              <p
                class="text-sm font-medium"
                :class="item.available ? 'text-text-primary' : 'text-text-muted'"
              >
                {{ item.value }}
              </p>
            </div>
          </component>
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <div class="mt-12 text-center">
          <p class="text-sm text-text-muted mb-4">Find me on social media</p>
          <div class="flex justify-center">
            <SocialLinks />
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
export default {
  components: { ScrollReveal, AvailabilityBadge, SocialLinks },
}
</script>
