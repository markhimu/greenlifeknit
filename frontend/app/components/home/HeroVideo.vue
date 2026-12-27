<script setup lang="ts">
import { gsap } from 'gsap'
import { company, stats } from '~/data/site'
import { home, labels } from '~/data/pages'

const root = ref<HTMLElement>()
const video = ref<HTMLVideoElement>()
const playing = ref(true)

const toggle = () => {
  const v = video.value
  if (!v) return
  if (v.paused) { v.play(); playing.value = true } else { v.pause(); playing.value = false }
}

let ctx: gsap.Context | undefined
onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    video.value?.pause()
    playing.value = false
    return
  }
  ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.from('.hv-media', { scale: 1.18, duration: 2.6 })
      .from('.hv-word', { yPercent: 115, duration: 1.3, stagger: 0.07 }, 0.25)
      .from('.hv-fade', { opacity: 0, y: 24, duration: 1.1, stagger: 0.1 }, 0.8)
      .from('.hv-stat', { opacity: 0, y: 30, duration: 1, stagger: 0.08 }, 1.05)

    // as the page scrolls away, the film sinks and darkens and the copy drifts up
    gsap.to('.hv-media', { yPercent: 18, scale: 1.08, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to('.hv-shade', { opacity: 0.85, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to('.hv-copy', { yPercent: -22, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: root.value, start: 'top top', end: 'bottom top', scrub: true } })
  }, root.value)
})
onBeforeUnmount(() => ctx?.revert())

const hero = home.hero
// each line splits into words so they can rise one by one; the highlight word is drawn in lime
const headline = computed(() => [hero.line1, hero.line2].filter(Boolean).map((l) => l.split(/\s+/).filter(Boolean)))
const isHighlight = (w: string) => !!hero.highlight && w.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase() === hero.highlight.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase()
</script>

<template>
  <section ref="root" class="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
    <div class="hv-media absolute inset-0 -z-20">
      <video
        ref="video"
        class="h-full w-full object-cover"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
        :poster="hero.poster || undefined"
        aria-hidden="true"
      >
        <source v-if="hero.video" :src="hero.video" type="video/mp4">
      </video>
    </div>
    <div class="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/45 to-ink/55" />
    <div class="absolute inset-y-0 left-0 -z-10 w-full bg-gradient-to-r from-ink/85 via-ink/35 to-transparent lg:w-3/4" />
    <div class="hv-shade absolute inset-0 -z-10 bg-ink opacity-0" />

    <div class="hv-copy wrap flex flex-1 flex-col justify-end pt-40 pb-12">
      <h1 class="display text-[52px] !leading-[0.95] text-white sm:text-[84px] lg:text-[96px] xl:text-[104px]">
        <span v-for="(line, li) in headline" :key="li" class="block overflow-hidden pb-[0.06em]">
          <span v-for="(w, wi) in line" :key="wi" class="hv-word mr-[0.22em] inline-block" :class="isHighlight(w) ? 'text-lime' : ''">{{ w }}</span>
        </span>
      </h1>
      <p class="hv-fade lead mt-7 max-w-xl text-white/80">{{ hero.text }}</p>
      <div class="hv-fade mt-9 flex flex-wrap items-center gap-3">
        <NuxtLink :to="hero.buttonLink" class="btn-lime">{{ hero.buttonLabel }} <AppIcon name="arrow" :size="18" /></NuxtLink>
        <a :href="company.profilePdf" target="_blank" rel="noopener" class="btn-line"><AppIcon name="download" :size="17" /> {{ hero.profileLabel }}</a>
      </div>
    </div>

    <div class="wrap relative pb-8">
      <div class="grid grid-cols-2 border-t border-white/15 lg:grid-cols-[repeat(4,1fr)_auto]">
        <div v-for="(s, i) in stats" :key="i" class="hv-stat border-white/15 py-6 pr-4" :class="i % 2 ? 'pl-5 border-l' : i ? 'lg:pl-5 lg:border-l' : ''">
          <p v-count class="font-head text-[34px] font-bold leading-none text-white sm:text-[42px]" style="font-stretch: 112%">{{ s.value }}</p>
          <p class="mt-2 text-[13.5px] text-white/60">{{ s.label }}</p>
        </div>
        <div class="hv-stat hidden items-center gap-5 pl-6 lg:flex">
          <button
            type="button"
            class="grid size-12 place-items-center rounded-full border border-white/30 text-white transition hover:border-lime hover:text-lime"
            :aria-label="playing ? labels.pauseVideo : labels.playVideo"
            @click="toggle"
          >
            <AppIcon :name="playing ? 'pause' : 'play'" :size="18" />
          </button>
          <span class="relative block h-14 w-px overflow-hidden bg-white/20" aria-hidden="true">
            <span class="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-lime" />
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
