<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  align: {
    type: String,
    default: 'left',
    validator: (v) => ['left', 'center'].includes(v),
  },
})
</script>

<template>
  <div :class="align === 'center' ? 'text-center' : 'text-left'">
    <p v-if="eyebrow" class="eyebrow mb-3">{{ eyebrow }}</p>
    <h2 class="text-gradient mb-4">{{ title }}</h2>
    <p v-if="subtitle" class="prose-muted max-w-2xl" :class="align === 'center' ? 'mx-auto' : ''">
      {{ subtitle }}
    </p>
  </div>
</template>
