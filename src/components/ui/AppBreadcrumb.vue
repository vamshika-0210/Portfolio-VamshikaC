<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const crumbs = computed(() => route.meta.breadcrumb || [])
</script>

<template>
  <nav
    v-if="crumbs.length"
    aria-label="Breadcrumb"
    class="container-main pt-28 pb-2"
  >
    <ol class="flex items-center gap-2 text-sm text-text-muted">
      <li
        v-for="(crumb, index) in crumbs"
        :key="index"
        class="flex items-center gap-2"
      >
        <span v-if="index > 0" class="text-white/20">/</span>
        <router-link
          v-if="crumb.to"
          :to="crumb.to"
          class="hover:text-text-primary transition-colors duration-200"
        >
          {{ crumb.label }}
        </router-link>
        <span v-else class="text-text-primary">{{ crumb.label }}</span>
      </li>
    </ol>
  </nav>
</template>
