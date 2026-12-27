<script setup lang="ts">
import { company } from '~/data/site'
withDefaults(defineProps<{ light?: boolean; small?: boolean }>(), { light: true, small: false })
</script>

<template>
  <NuxtLink to="/" class="group flex items-center gap-3" :aria-label="`${company.name} home`">
    <span class="grid shrink-0 place-items-center rounded-xl bg-white p-1.5 shadow-sm transition-transform duration-500 group-hover:-rotate-3" :class="small ? 'size-11' : 'size-13'">
      <img :src="imgSrc(company.logo)" alt="" width="220" height="220" class="h-full w-full object-contain">
    </span>
    <span class="leading-none">
      <span class="block font-head text-[16px] font-extrabold tracking-[0.01em] uppercase sm:text-[18px]" :class="light ? 'text-white' : 'text-ink'" style="font-stretch: 108%">{{ company.logoLine1 }}</span>
      <span v-if="company.logoLine2" class="mt-1.5 block text-[11.5px] font-semibold tracking-[0.2em] uppercase sm:text-[12.5px]" :class="light ? 'text-lime' : 'text-leaf'">{{ company.logoLine2 }}</span>
    </span>
  </NuxtLink>
</template>
