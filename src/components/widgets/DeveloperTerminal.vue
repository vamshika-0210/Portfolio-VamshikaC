<script setup>
import { site } from '@/content/site'
</script>

<template>
  <div class="glass-card p-5 font-mono text-sm overflow-hidden">
    <div class="space-y-4">
      <div>
        <p class="text-primary/80">
          <span class="text-text-muted">&gt;</span> whoami
        </p>
        <p class="text-text-primary pl-4 mt-1">{{ site.name }}</p>
      </div>
      <div>
        <p class="text-primary/80">
          <span class="text-text-muted">&gt;</span> current_focus
        </p>
        <p
          v-for="focus in site.currentFocus"
          :key="focus"
          class="text-text-muted pl-4 mt-1"
        >
          {{ focus }}
        </p>
      </div>
      <div>
        <p class="text-primary/80">
          <span class="text-text-muted">&gt;</span> status
        </p>
        <p class="text-emerald-400/90 pl-4 mt-1 text-xs sm:text-sm leading-relaxed">
          {{ site.availability }}
        </p>
      </div>
    </div>
  </div>
</template>
