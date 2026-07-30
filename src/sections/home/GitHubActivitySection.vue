<template>
  <section class="section-padding">
    <div class="container-main">
      <ScrollReveal>
        <AppSectionHeading
          eyebrow="Open Source"
          title="GitHub Activity"
          subtitle="Building in public and contributing to the developer community."
          class="mb-12"
        />
      </ScrollReveal>
      <ScrollReveal>
        <GitHubActivity />
      </ScrollReveal>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
import AppSectionHeading from '@/components/ui/AppSectionHeading.vue'
import GitHubActivity from '@/components/widgets/GitHubActivity.vue'
export default {
  components: { ScrollReveal, AppSectionHeading, GitHubActivity },
}
</script>
