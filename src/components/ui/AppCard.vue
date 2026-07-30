<template>
  <div
    class="glass-card card-hover"
    :class="padding"
  >
    <slot />
  </div>
</template>

<script setup>
defineProps({
  padding: {
    type: String,
    default: 'p-6',
  },
})
</script>
