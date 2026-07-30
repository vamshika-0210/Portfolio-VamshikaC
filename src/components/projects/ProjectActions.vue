<script setup>
defineProps({
  links: { type: Object, required: true },
})
</script>

<template>
  <div class="flex flex-wrap items-center gap-2 pt-4 border-t border-white/[0.06]">
    <AppButton
      variant="primary"
      size="sm"
      :disabled="!links.viewProject"
      :href="links.viewProject"
      :title="!links.viewProject ? 'Coming soon' : undefined"
    >
      View Project
    </AppButton>
    <AppButton
      v-if="links.github"
      :href="links.github"
      external
      variant="outline"
      size="sm"
    >
      GitHub
    </AppButton>
    <AppButton
      v-if="links.demo"
      :href="links.demo"
      external
      variant="ghost"
      size="sm"
    >
      Live Demo
    </AppButton>
    <span v-if="!links.viewProject && !links.github && !links.demo" class="text-xs text-text-muted">
      Links coming soon
    </span>
  </div>
</template>

<script>
import AppButton from '@/components/ui/AppButton.vue'
export default { components: { AppButton } }
</script>
