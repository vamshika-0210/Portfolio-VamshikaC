<template>
  <div>
    <HeroSection />
    <CurrentlyBuildingSection />
    <FeaturedProjectsSection />
    <TechStackSection />
    <GitHubActivitySection />
  </div>
</template>

<script setup>
import HeroSection from '@/sections/home/HeroSection.vue'
import CurrentlyBuildingSection from '@/sections/home/CurrentlyBuildingSection.vue'
import FeaturedProjectsSection from '@/sections/home/FeaturedProjectsSection.vue'
import TechStackSection from '@/sections/home/TechStackSection.vue'
import GitHubActivitySection from '@/sections/home/GitHubActivitySection.vue'
</script>
