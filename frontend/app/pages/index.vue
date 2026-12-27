<script setup lang="ts">
import { certifications, people, productCats } from '~/data/site'
import { home, seo } from '~/data/pages'

useSeoMeta({
  title: () => home.seoTitle,
  description: () => home.seoDescription,
  ogTitle: () => `${seo.siteName} | ${home.seoTitle}`,
  ogDescription: () => home.seoDescription,
})

const board = computed(() => people.filter((p) => p.group === 'board').slice(0, 4))
const h = home
</script>

<template>
  <div>
    <HomeHeroVideo />

    <!-- intro -->
    <section class="rings relative overflow-hidden bg-coal py-24 text-white/75 sm:py-32">
      <div class="wrap grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h2 v-split class="display h-section text-white">{{ h.intro.title }}</h2>
          <p v-reveal class="lead mt-8 text-white/85">{{ h.intro.text }}</p>
          <p v-if="h.intro.more" v-reveal class="mt-5">{{ h.intro.more }}</p>
          <div v-reveal class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <NuxtLink to="/about" class="btn-lime">{{ h.intro.buttonLabel }} <AppIcon name="arrow" :size="18" /></NuxtLink>
            <NuxtLink to="/about#leadership" class="font-head font-semibold text-white underline decoration-lime decoration-2 underline-offset-8 transition hover:text-lime">{{ h.intro.boardLabel }}</NuxtLink>
          </div>
        </div>

        <div class="relative pb-16 lg:pb-24">
          <div v-reveal="'clip'" class="relative aspect-[4/3] w-[88%] overflow-hidden rounded-2xl">
            <div v-parallax="12" class="h-full w-full"><Pic :name="h.intro.image" :alt="h.intro.imageAlt" sizes="(min-width: 1024px) 560px, 90vw" /></div>
          </div>
          <div v-reveal="{ delay: 0.25 }" class="absolute right-0 bottom-0 w-[56%] overflow-hidden rounded-2xl border-[6px] border-coal shadow-2xl">
            <div class="aspect-[4/3]"><Pic :name="h.intro.image2" :alt="h.intro.image2Alt" sizes="360px" /></div>
          </div>
          <!-- rotating seal -->
          <div class="absolute top-[58%] left-[-6%] hidden size-36 sm:block lg:left-[-10%]" aria-hidden="true">
            <svg viewBox="0 0 120 120" class="spin-slow absolute inset-0 text-lime">
              <defs><path id="seal" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
              <text font-size="10.5" letter-spacing="2.6" fill="currentColor" font-family="Archivo" font-weight="600">
                <textPath href="#seal">{{ h.intro.seal }}</textPath>
              </text>
            </svg>
            <span class="absolute inset-[30%] grid place-items-center rounded-full bg-lime font-head text-[22px] font-extrabold text-ink">{{ h.intro.sealBadge }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- capacity tiles -->
    <section class="bg-ink py-24 sm:py-28">
      <div class="wrap">
        <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 v-split class="display h-section max-w-3xl text-white">{{ h.capacities.title }}</h2>
          <NuxtLink v-reveal to="/facilities" class="link-arrow !text-lime">{{ h.capacities.linkLabel }} <AppIcon name="arrow" :size="18" /></NuxtLink>
        </div>

        <div v-reveal class="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <NuxtLink
            v-for="(c, i) in h.capacities.tiles"
            :key="i"
            data-stagger
            :to="c.link || '/facilities'"
            class="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl p-4 sm:p-6"
          >
            <div class="absolute inset-0 -z-10 transition-transform duration-[1.2s] ease-(--ease-out-soft) group-hover:scale-110">
              <Pic :name="c.image" :alt="c.title" sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw" />
            </div>
            <div class="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/10 transition-opacity duration-500 group-hover:opacity-90" />
            <p class="font-head text-[30px] font-bold leading-none text-white sm:text-[44px]" style="font-stretch: 112%">
              <span v-count>{{ c.value }}</span>
            </p>
            <p class="mt-1 text-[12.5px] text-lime sm:text-[14px]">{{ c.unit }}</p>
            <div class="mt-3 flex items-center justify-between gap-2 border-t border-white/20 pt-3 sm:mt-4 sm:pt-4">
              <h3 class="font-head text-[14.5px] font-semibold leading-tight text-white sm:text-[18px]">{{ c.title }}</h3>
              <span class="hidden size-9 shrink-0 place-items-center rounded-full bg-white/10 text-white sm:grid transition duration-500 group-hover:rotate-[-45deg] group-hover:bg-lime group-hover:text-ink">
                <AppIcon name="arrow" :size="16" />
              </span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <HomeProcessScroll />

    <!-- products -->
    <section class="knit py-24 sm:py-32">
      <div class="wrap">
        <div class="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 v-split class="display h-section">{{ h.products.title }}</h2>
          <p v-reveal class="max-w-lg text-[16px] lg:justify-self-end">{{ h.products.text }}</p>
        </div>
        <div v-reveal class="mt-14 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-5 lg:grid-cols-4">
          <NuxtLink
            v-for="c in productCats"
            :key="c.id"
            data-stagger
            :to="`/products?type=${c.id}`"
            class="group block min-w-0"
          >
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#ecebe7]">
              <img :src="imgSrc(c.cover, true)" :alt="c.label" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition duration-700 ease-(--ease-out-soft) group-hover:scale-105" :class="c.hover ? 'group-hover:opacity-0' : ''">
              <img v-if="c.hover" :src="imgSrc(c.hover, true)" alt="" loading="lazy" class="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition duration-700 ease-(--ease-out-soft) group-hover:scale-100 group-hover:opacity-100">
              <span class="absolute right-4 bottom-4 grid size-11 translate-y-3 place-items-center rounded-full bg-white text-ink opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <AppIcon name="arrow" :size="18" />
              </span>
            </div>
            <h3 class="mt-5 font-head text-[19px] font-semibold transition group-hover:text-leaf sm:text-[21px]">{{ c.label }}</h3>
            <p class="mt-1 text-[14px] sm:text-[15px]">{{ c.text }}</p>
          </NuxtLink>
        </div>
        <div v-reveal class="mt-12">
          <NuxtLink to="/products" class="btn-dark">{{ h.products.buttonLabel }} <AppIcon name="arrow" :size="18" /></NuxtLink>
        </div>
      </div>
    </section>

    <!-- sustainability band with yarn film -->
    <section class="relative isolate overflow-hidden bg-ink py-28 text-white sm:py-36">
      <video v-if="h.green.video" class="absolute inset-0 -z-20 h-full w-full object-cover opacity-60" autoplay muted loop playsinline preload="none" :poster="h.green.poster || undefined" aria-hidden="true">
        <source :src="h.green.video" type="video/mp4">
      </video>
      <div class="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      <div class="wrap grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <h2 v-split class="display text-[38px] !leading-[1] text-white sm:text-[58px] lg:text-[72px]">{{ h.green.title }}</h2>
          <p v-reveal class="lead mt-7 max-w-xl text-white/80">{{ h.green.text }}</p>
          <NuxtLink v-reveal to="/sustainability" class="btn-lime mt-9">{{ h.green.buttonLabel }} <AppIcon name="arrow" :size="18" /></NuxtLink>
        </div>
        <div v-if="h.green.badges.length" v-reveal class="grid grid-cols-3 gap-px overflow-hidden rounded-2xl bg-white/15 backdrop-blur-sm">
          <div v-for="(b, i) in h.green.badges" :key="i" data-stagger class="bg-ink/60 p-5 sm:p-6">
            <p class="font-head text-[34px] font-bold leading-none text-lime sm:text-[40px]" style="font-stretch: 112%">{{ b.value }}</p>
            <p class="mt-3 text-[13.5px] leading-snug text-white/70">{{ b.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- certifications -->
    <section v-if="certifications.length" class="border-b border-line bg-white py-16">
      <div class="wrap mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <h2 v-reveal class="font-head text-[24px] font-semibold">{{ h.certifications.title }}</h2>
        <NuxtLink v-reveal to="/sustainability#certifications" class="link-arrow">{{ h.certifications.linkLabel }} <AppIcon name="arrow" :size="17" /></NuxtLink>
      </div>
      <CertStrip />
    </section>

    <!-- clients -->
    <section class="bg-paper py-24 sm:py-28">
      <div class="wrap mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
        <h2 v-split class="display h-section">{{ h.clients.title }}</h2>
        <p v-reveal class="max-w-lg text-[16px] lg:justify-self-end">{{ h.clients.text }}</p>
      </div>
      <ClientWall />
    </section>

    <!-- leadership teaser -->
    <section class="py-24 sm:py-28">
      <div class="wrap grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:items-center">
        <div>
          <h2 v-split class="display h-section">{{ h.leadership.title }}</h2>
          <p v-reveal class="mt-6 max-w-md">{{ h.leadership.text }}</p>
          <NuxtLink v-reveal to="/about#leadership" class="link-arrow mt-8">{{ h.leadership.linkLabel }} <AppIcon name="arrow" :size="18" /></NuxtLink>
        </div>
        <div v-reveal class="grid grid-cols-2 gap-4 sm:gap-6" :class="board.length > 3 ? 'md:grid-cols-4' : 'md:grid-cols-3'">
          <div v-for="(d, i) in board" :key="i" data-stagger class="group min-w-0">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl bg-paper">
              <Pic v-if="d.img" :name="d.img" :alt="d.name" sizes="(min-width: 768px) 220px, 45vw" />
              <span class="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100" />
            </div>
            <h3 class="mt-4 font-head text-[15px] font-semibold leading-snug sm:text-[17px]">{{ d.name }}</h3>
            <p class="mt-1 text-[13px] text-leaf sm:text-[14px]">{{ d.role }}</p>
          </div>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
