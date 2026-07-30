<script setup>
defineProps({
  skills: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    <div
      v-for="group in skills"
      :key="group.category"
      class="glass-card p-5 card-hover"
    >
      <h3 class="text-sm font-medium text-text-primary mb-3">{{ group.category }}</h3>
      <div class="flex flex-wrap gap-2">
        <AppTag v-for="item in group.items" :key="item">{{ item }}</AppTag>
      </div>
    </div>
  </div>
</template>

<script>
import AppTag from '@/components/ui/AppTag.vue'
export default { components: { AppTag } }
</script>
