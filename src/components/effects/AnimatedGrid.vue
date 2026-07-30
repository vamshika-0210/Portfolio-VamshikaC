<template>
  <div
    class="absolute inset-0 opacity-[0.03]"
    style="
      background-image:
        linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px),
        linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px);
      background-size: 60px 60px;
      animation: gridDrift 30s linear infinite;
    "
  />
</template>

<style scoped>
@keyframes gridDrift {
  0% { transform: translateY(0); }
  100% { transform: translateY(60px); }
}

@media (prefers-reduced-motion: reduce) {
  div {
    animation: none !important;
  }
}
</style>
