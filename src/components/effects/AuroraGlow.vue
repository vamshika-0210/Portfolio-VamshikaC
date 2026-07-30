<template>
  <div class="absolute inset-0 overflow-hidden">
    <div
      class="absolute -top-1/4 -left-1/4 h-[600px] w-[600px] rounded-full opacity-20 blur-[120px]"
      style="background: radial-gradient(circle, #3B82F6 0%, transparent 70%); animation: aurora 20s ease-in-out infinite;"
    />
    <div
      class="absolute -bottom-1/4 -right-1/4 h-[500px] w-[500px] rounded-full opacity-15 blur-[100px]"
      style="background: radial-gradient(circle, #60A5FA 0%, transparent 70%); animation: aurora 25s ease-in-out infinite reverse;"
    />
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-10 blur-[80px]"
      style="background: radial-gradient(circle, #6366F1 0%, transparent 70%); animation: aurora 30s ease-in-out infinite;"
    />
  </div>
</template>

<style scoped>
@keyframes aurora {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -20px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
}

@media (prefers-reduced-motion: reduce) {
  div > div {
    animation: none !important;
  }
}
</style>
