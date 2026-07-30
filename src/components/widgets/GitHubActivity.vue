<script setup>
import { social } from '@/content/social'
</script>

<template>
  <div class="glass-card p-6 card-hover">
    <div class="flex items-start justify-between gap-4 mb-4">
      <div>
        <h3 class="text-base font-semibold text-text-primary mb-1">GitHub Activity</h3>
        <p class="text-sm text-text-muted">Open source contributions & repositories</p>
      </div>
      <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.06]">
        <svg class="h-5 w-5 text-text-muted" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-1.125-.585-1.23-.585-1.23-1.185 0-.81.735-1.185 1.23-1.185 1.14 0 1.935 1.185 2.43 1.815.72.99 1.395 1.185 2.25 1.185.855 0 1.23-.39 1.23-1.185 0-.6-.105-.6-1.23-1.185-.51-.285-1.095-1.35-1.23-1.695-.24-.675-1.02-1.965-4.035-1.41 0-1.005-.015-1.95-.015-2.235 0-.315.225-.675.825-.57C20.565 21.795 24 17.31 24 12 24 5.37 18.63 0 12 0z" />
        </svg>
      </div>
    </div>

    <div class="grid grid-cols-3 gap-4 mb-5">
      <div class="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.04]">
        <p class="text-xl font-semibold text-text-primary">31</p>
        <p class="text-xs text-text-muted mt-0.5">Repositories</p>
      </div>
      <div class="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.04]">
        <p class="text-xl font-semibold text-text-primary">—</p>
        <p class="text-xs text-text-muted mt-0.5">Contributions</p>
      </div>
      <div class="text-center p-3 rounded-xl bg-white/[0.03] border border-white/[0.04]">
        <p class="text-xl font-semibold text-text-primary">—</p>
        <p class="text-xs text-text-muted mt-0.5">Stars</p>
      </div>
    </div>

    <div class="flex items-center justify-between">
      <p class="text-xs text-text-muted">Live activity feed — coming soon</p>
      <AppButton
        :href="social.github.url"
        external
        variant="ghost"
        size="sm"
      >
        View Profile →
      </AppButton>
    </div>
  </div>
</template>

<script>
import AppButton from '@/components/ui/AppButton.vue'
export default { components: { AppButton } }
</script>
