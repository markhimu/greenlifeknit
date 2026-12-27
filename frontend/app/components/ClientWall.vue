<script setup lang="ts">
import { clients } from '~/data/site'
const rows = computed(() => {
  const half = Math.ceil(clients.length / 2)
  return [clients.slice(0, half), clients.slice(half)].filter((r) => r.length)
})
</script>

<template>
  <div class="marquee-wrap space-y-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
    <div v-for="(r, ri) in rows" :key="ri" class="flex w-max gap-5 pr-5" :class="ri ? 'marquee-rev' : 'marquee'">
      <div
        v-for="(c, i) in [...r, ...r]"
        :key="i"
        class="grid h-24 w-48 shrink-0 place-items-center rounded-2xl border border-line bg-white px-6 transition duration-500 hover:-translate-y-1 hover:border-leaf/40 hover:shadow-[0_14px_30px_-18px_rgba(10,138,60,.5)] sm:h-28 sm:w-56"
        :aria-hidden="i >= r.length"
      >
        <img :src="imgSrc(c.logo)" :alt="i < r.length ? (c.name || 'Client brand logo') : ''" class="max-h-16 w-auto object-contain mix-blend-multiply">
      </div>
    </div>
  </div>
</template>
