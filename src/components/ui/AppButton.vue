<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'ghost', 'outline'].includes(v),
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v),
  },
  href: { type: String, default: null },
  to: { type: [String, Object], default: null },
  disabled: { type: Boolean, default: false },
  external: { type: Boolean, default: false },
  tag: { type: String, default: null },
})

const sizeClasses = {
  sm: 'px-3.5 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

const variantClasses = {
  primary:
    'bg-primary text-white hover:bg-primary/90 btn-glow border border-primary/20',
  secondary:
    'bg-white/[0.06] text-text-primary hover:bg-white/[0.1] border border-white/[0.08]',
  ghost: 'text-text-muted hover:text-text-primary hover:bg-white/[0.04]',
  outline:
    'border border-white/[0.12] text-text-primary hover:border-primary/40 hover:bg-primary/5',
}
</script>

<template>
  <component
    :is="tag || (to ? 'router-link' : href ? 'a' : 'button')"
    :to="to"
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :disabled="disabled"
    class="inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-300 focus-ring disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none"
    :class="[sizeClasses[size], variantClasses[variant]]"
  >
    <slot />
  </component>
</template>
