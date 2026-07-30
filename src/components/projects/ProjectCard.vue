<script setup>
defineProps({
  project: { type: Object, required: true },
  compact: { type: Boolean, default: false },
})
</script>

<template>
  <article class="glass-card overflow-hidden card-hover group flex flex-col h-full">
    <!-- Cover -->
    <div
      class="relative h-44 sm:h-48 overflow-hidden"
      :class="`bg-gradient-to-br ${project.coverGradient}`"
    >
      <div class="absolute inset-0 bg-gradient-to-t from-bg-secondary/80 to-transparent" />
      <div class="absolute bottom-4 left-5 right-5">
        <div class="flex flex-wrap gap-2 mb-2">
          <AppTag v-for="tag in project.tags.slice(0, 2)" :key="tag">{{ tag }}</AppTag>
        </div>
        <h3 class="text-lg sm:text-xl font-semibold text-text-primary">{{ project.name }}</h3>
      </div>
    </div>

    <!-- Content -->
    <div class="p-5 sm:p-6 flex flex-col flex-1">
      <p class="text-sm text-text-muted leading-relaxed mb-4">{{ project.description }}</p>

      <template v-if="!compact">
        <div class="mb-4">
          <p class="text-xs font-medium text-text-primary mb-1.5 uppercase tracking-wide">Problem Solved</p>
          <p class="text-sm text-text-muted leading-relaxed">{{ project.problemSolved }}</p>
        </div>

        <div class="mb-5">
          <p class="text-xs font-medium text-text-primary mb-2 uppercase tracking-wide">Engineering Highlights</p>
          <ul class="space-y-1.5">
            <li
              v-for="(highlight, i) in project.engineeringHighlights.slice(0, 3)"
              :key="i"
              class="flex items-start gap-2 text-sm text-text-muted"
            >
              <span class="mt-1.5 h-1 w-1 rounded-full bg-primary flex-shrink-0" />
              {{ highlight }}
            </li>
          </ul>
        </div>
      </template>

      <div class="flex flex-wrap gap-2 mb-5 mt-auto">
        <AppTag v-for="tech in project.techStack" :key="tech">{{ tech }}</AppTag>
      </div>

      <ProjectActions :links="project.links" />
    </div>
  </article>
</template>

<script>
import AppTag from '@/components/ui/AppTag.vue'
import ProjectActions from './ProjectActions.vue'
export default { components: { AppTag, ProjectActions } }
</script>
