<script setup lang="ts">
import { certifications } from '~/data/site'
const row = computed(() => [...certifications, ...certifications])
</script>

<template>
  <div class="marquee-wrap relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
    <div class="marquee flex w-max items-center gap-14 pr-14">
      <img
        v-for="(c, i) in row"
        :key="i"
        :src="imgSrc(c.logo)"
        :alt="i < certifications.length ? c.name : ''"
        :aria-hidden="i >= certifications.length"
        class="h-16 w-auto object-contain grayscale-[35%] transition duration-500 hover:grayscale-0 sm:h-20"
      >
    </div>
  </div>
</template>
