<script setup lang="ts">
import { nav } from '~/data/site'
import { labels } from '~/data/pages'
const props = defineProps<{ title: string; text?: string; img: string; alt: string; crumb?: string }>()
// breadcrumb label: the page's name in the main menu
const route = useRoute()
const here = computed(() => props.crumb || nav.find((n) => n.to === route.path)?.label || props.title)
</script>

<template>
  <section class="relative isolate flex min-h-[560px] items-end overflow-hidden bg-ink pt-40 pb-16 sm:min-h-[620px] sm:pb-20">
    <div class="absolute inset-0 -z-10 overflow-hidden">
      <div v-parallax="16" class="hero-zoom h-full w-full"><Pic :name="img" :alt="alt" eager /></div>
    </div>
    <div class="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/35" />
    <div class="absolute inset-y-0 left-0 -z-10 w-2/3 bg-gradient-to-r from-ink/80 to-transparent" />

    <div class="wrap">
      <nav aria-label="Breadcrumb" class="hero-fade mb-6 flex items-center gap-2 text-[14px] text-white/60">
        <NuxtLink to="/" class="transition hover:text-lime">{{ labels.breadcrumbHome }}</NuxtLink>
        <span class="h-px w-5 bg-white/40" />
        <span class="text-white">{{ here }}</span>
      </nav>
      <h1 v-split="'now'" class="display max-w-4xl text-[40px] !leading-[1.02] text-white sm:text-[60px] lg:text-[76px]">{{ title }}</h1>
      <p v-if="text" class="hero-fade lead mt-6 max-w-2xl text-white/75" style="animation-delay: .45s">{{ text }}</p>
    </div>
  </section>
</template>

<style scoped>
.hero-zoom :deep(img) { animation: hero-zoom 2.4s cubic-bezier(.22,1,.36,1) both; }
@keyframes hero-zoom { from { transform: scale(1.14); filter: brightness(.6); } to { transform: none; filter: none; } }
.hero-fade { animation: hero-fade 1s cubic-bezier(.22,1,.36,1) .2s both; }
@keyframes hero-fade { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .hero-zoom :deep(img), .hero-fade { animation: none; } }
</style>
