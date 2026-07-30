<script setup>
import { projects } from '@/content/projects'
</script>

<template>
  <section class="section-padding pt-0">
    <div class="container-main">
      <div class="grid gap-6 md:grid-cols-2">
        <ScrollReveal v-for="project in projects" :key="project.id">
          <ProjectCard :project="project" />
        </ScrollReveal>
      </div>
    </div>
  </section>
</template>

<script>
import ScrollReveal from '@/components/effects/ScrollReveal.vue'
import ProjectCard from '@/components/projects/ProjectCard.vue'
export default { components: { ScrollReveal, ProjectCard } }
</script>
