<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
    :class="variantClasses[variant]"
  >
    <span
      v-if="dot"
      class="h-1.5 w-1.5 rounded-full"
      :class="dotClasses[variant]"
    />
    <slot />
  </span>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'primary', 'success', 'muted'].includes(v),
  },
  dot: { type: Boolean, default: false },
})

const variantClasses = {
  default: 'bg-white/[0.06] text-text-primary border border-white/[0.08]',
  primary: 'bg-primary/10 text-primary border border-primary/20',
  success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  muted: 'bg-white/[0.04] text-text-muted border border-white/[0.06]',
}

const dotClasses = {
  default: 'bg-text-muted',
  primary: 'bg-primary animate-pulse-soft',
  success: 'bg-emerald-400 animate-pulse-soft',
  muted: 'bg-text-muted',
}
</script>
