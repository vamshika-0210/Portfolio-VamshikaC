<script setup>
import { featuredProjects } from '@/content/projects'
</script>

<template>
  <section class="section-padding">
    <div class="container-main">
      <ScrollReveal>
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <AppSectionHeading
            eyebrow="Work"
            title="Featured Projects"
            subtitle="Selected engineering work that demonstrates my approach to building reliable systems."
          />
          <AppButton to="/projects" variant="ghost" size="sm" class="flex-shrink-0">
            View all projects →
          </AppButton>
        </div>
      </ScrollReveal>

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ScrollReveal v-for="project in featuredProjects" :key="project.id">
          <ProjectCard :project="project" compact />
        </ScrollReveal>
      </div>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
import AppSectionHeading from '@/components/ui/AppSectionHeading.vue'
import AppButton from '@/components/ui/AppButton.vue'
import ProjectCard from '@/components/projects/ProjectCard.vue'
export default {
  components: { ScrollReveal, AppSectionHeading, AppButton, ProjectCard },
}
</script>
