<script setup lang="ts">
import { company } from '~/data/site'
</script>

<template>
  <section class="relative isolate overflow-hidden bg-leaf py-20 text-white sm:py-24">
    <div class="absolute inset-0 -z-10 opacity-25">
      <div v-parallax="14" class="h-full w-full"><Pic name="knit-texture" alt="" /></div>
    </div>
    <div class="absolute inset-0 -z-10 bg-gradient-to-r from-leaf via-leaf/90 to-leaf-2/70" />
    <svg class="spin-slow absolute -right-24 -top-24 -z-10 size-[420px] text-white/10" viewBox="0 0 200 200" aria-hidden="true">
      <circle v-for="r in [40, 60, 80, 98]" :key="r" cx="100" cy="100" :r="r" fill="none" stroke="currentColor" stroke-width=".6" stroke-dasharray="2 5" />
    </svg>
    <div class="wrap grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <h2 v-split class="display text-[32px] text-white sm:text-[46px]">Planning your next knit programme?</h2>
        <p v-reveal class="lead mt-5 max-w-2xl text-white/85">Send us the tech pack or a reference sample. Our merchandising team replies with fabric options, a costing and a sampling date.</p>
      </div>
      <div v-reveal="{ delay: 0.15 }" class="flex flex-wrap gap-3 lg:justify-end">
        <NuxtLink to="/contact#inquiry" class="btn bg-white text-ink hover:bg-ink hover:text-white">Start an inquiry <AppIcon name="arrow" :size="18" /></NuxtLink>
        <a :href="`tel:${company.phoneHref}`" class="btn-line"><AppIcon name="phone" :size="17" /> {{ company.phone }}</a>
      </div>
    </div>
  </section>
</template>
