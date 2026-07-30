<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '@/content/site'
import AppButton from '@/components/ui/AppButton.vue'

const route = useRoute()
const isOpen = ref(false)

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Projects', to: '/projects' },
  { name: 'Blog', to: '/blog' },
  { name: 'Contact', to: '/contact' },
]

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

function toggleMenu() {
  isOpen.value = !isOpen.value
}

function closeMenu() {
  isOpen.value = false
}
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4">
    <nav
      class="container-main glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between"
      aria-label="Main navigation"
    >
      <!-- Logo -->
      <router-link
        to="/"
        class="text-sm font-semibold text-text-primary hover:text-primary transition-colors duration-200 focus-ring rounded-lg"
        @click="closeMenu"
      >
        {{ site.name.split(' ')[0] }}<span class="text-primary">.</span>
      </router-link>

      <!-- Desktop Nav -->
      <div class="hidden md:flex items-center gap-1 relative">
        <router-link
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="relative px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors duration-200 focus-ring"
          :class="isActive(link.to) ? 'text-text-primary' : 'text-text-muted hover:text-text-primary'"
        >
          {{ link.name }}
          <span
            v-if="isActive(link.to)"
            class="absolute inset-0 rounded-lg bg-white/[0.06] -z-10"
          />
        </router-link>
      </div>

      <!-- Desktop Actions -->
      <div class="hidden md:flex items-center gap-3">
        <AppButton
          v-if="site.resume.available"
          :href="site.resume.url"
          variant="outline"
          size="sm"
        >
          Resume
        </AppButton>
        <AppButton
          v-else
          variant="outline"
          size="sm"
          disabled
          title="Resume coming soon"
        >
          Resume
        </AppButton>
      </div>

      <!-- Mobile Menu Button -->
      <button
        class="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-white/[0.06] transition-colors focus-ring"
        :aria-expanded="isOpen"
        aria-label="Toggle menu"
        @click="toggleMenu"
      >
        <span
          class="block h-0.5 w-5 bg-text-primary transition-transform duration-300"
          :class="isOpen ? 'rotate-45 translate-y-2' : ''"
        />
        <span
          class="block h-0.5 w-5 bg-text-primary transition-opacity duration-300"
          :class="isOpen ? 'opacity-0' : ''"
        />
        <span
          class="block h-0.5 w-5 bg-text-primary transition-transform duration-300"
          :class="isOpen ? '-rotate-45 -translate-y-2' : ''"
        />
      </button>
    </nav>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isOpen"
        class="md:hidden container-main mt-2 glass rounded-2xl p-4"
      >
        <div class="flex flex-col gap-1">
          <router-link
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-4 py-3 text-sm font-medium rounded-xl transition-colors duration-200"
            :class="isActive(link.to) ? 'text-text-primary bg-white/[0.06]' : 'text-text-muted hover:text-text-primary hover:bg-white/[0.04]'"
            @click="closeMenu"
          >
            {{ link.name }}
          </router-link>
        </div>
        <div class="mt-3 pt-3 border-t border-white/[0.06]">
          <AppButton
            variant="outline"
            size="sm"
            class="w-full"
            :disabled="!site.resume.available"
            :href="site.resume.available ? site.resume.url : null"
          >
            Resume
          </AppButton>
        </div>
      </div>
    </Transition>
  </header>
</template>
