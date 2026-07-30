<script setup>
import AppBadge from '@/components/ui/AppBadge.vue'
import { site } from '@/content/site'
</script>

<template>
  <AppBadge variant="success" dot>
    {{ site.availability }}
  </AppBadge>
</template>
