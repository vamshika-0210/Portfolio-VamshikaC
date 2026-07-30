<script setup>
defineProps({
  minutes: { type: Number, required: true },
})
</script>

<template>
  <span class="text-xs text-text-muted">{{ minutes }} min read</span>
</template>
