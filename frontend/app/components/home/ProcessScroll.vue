<script setup lang="ts">
import { gsap } from 'gsap'
import { processSteps } from '~/data/site'

const imgs = ['yarn-rolls', 'knitting-creel', 'slitter', 'cutting-2', 'print-table', 'sewing-2', 'washing-line', 'ironing']
const section = ref<HTMLElement>()
const track = ref<HTMLElement>()
const bar = ref<HTMLElement>()

let mm: gsap.MatchMedia | undefined
onMounted(() => {
  mm = gsap.matchMedia()
  // Desktop: the section pins and the cards slide sideways as you scroll down.
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const el = track.value!
    const distance = () => el.scrollWidth - window.innerWidth + 64
    const tween = gsap.to(el, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section.value,
        start: 'top top',
        end: () => '+=' + distance(),
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        onUpdate: (self) => { if (bar.value) bar.value.style.transform = `scaleX(${self.progress})` },
      },
    })
    // each photo eases from slightly zoomed to flat as its card crosses the screen
    gsap.utils.toArray<HTMLElement>('.ps-img').forEach((img) => {
      gsap.fromTo(img, { scale: 1.25 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: img, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
      })
    })
  })
})
onBeforeUnmount(() => mm?.revert())
</script>

<template>
  <section ref="section" class="relative overflow-hidden bg-paper py-20 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
    <div class="wrap flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <h2 v-split class="display h-section max-w-2xl">From yarn cone to export carton</h2>
      <p v-reveal class="max-w-md text-[16px]">Eight steps, one compound. Keeping every process in-house is how we hold quality and lead times without waiting on outside mills.</p>
    </div>

    <div class="mt-12 lg:mt-14">
      <div ref="track" class="flex gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:w-max lg:overflow-visible lg:pr-16 lg:pl-[max(2rem,calc((100vw-var(--container-site))/2+2rem))]">
        <article
          v-for="(s, i) in processSteps"
          :key="s.title"
          class="group w-[78vw] shrink-0 sm:w-[360px] lg:w-[380px]"
        >
          <div class="relative aspect-[4/3] overflow-hidden rounded-2xl bg-coal">
            <div class="ps-img h-full w-full transition-transform duration-700 group-hover:scale-105"><Pic :name="imgs[i]!" :alt="s.title" sizes="400px" /></div>
            <span class="absolute top-4 left-4 grid size-11 place-items-center rounded-full bg-white/90 font-head text-[15px] font-bold text-ink backdrop-blur">{{ i + 1 }}</span>
          </div>
          <h3 class="mt-5 font-head text-[22px] font-semibold">{{ s.title }}</h3>
          <p class="mt-1.5 text-[15px]">{{ s.text }}</p>
        </article>
      </div>
    </div>

    <div class="wrap mt-10 hidden lg:block" aria-hidden="true">
      <div class="h-[3px] w-full overflow-hidden rounded-full bg-ink/10">
        <div ref="bar" class="h-full origin-left scale-x-0 bg-leaf" />
      </div>
    </div>
  </section>
</template>
