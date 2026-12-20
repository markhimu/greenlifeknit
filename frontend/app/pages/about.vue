<script setup lang="ts">
import { about, company, directors, management, stats, timeline, values } from '~/data/site'

useSeoMeta({
  title: 'About Us, Vision and Leadership',
  description: 'Green Life Knit Composite Ltd.: a 100% export-oriented knit composite manufacturer in Ashulia, Dhaka since 2010. Our story, vision, quality mission, values and leadership.',
})
</script>

<template>
  <div>
    <PageHero
      title="Honest garments since 2010"
      text="A group of knit units on our own land in Ashulia, Dhaka, making garments for global brands since 2010."
      img="building-gate"
      alt="Green Life factory gate in Ashulia"
      crumb="About"
    />

    <!-- story -->
    <section class="py-24 sm:py-32">
      <div class="wrap grid gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 v-split class="display h-section">Who we are</h2>
          <p v-reveal class="lead mt-8 text-ink">{{ about.intro }}</p>
          <p v-for="(p, i) in about.body" :key="i" v-reveal class="mt-5">{{ p }}</p>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div v-reveal="'clip'" class="col-span-2 aspect-[16/10] overflow-hidden rounded-2xl">
            <div v-parallax="10" class="h-full w-full"><Pic name="showroom" alt="Green Life sample showroom and meeting room" sizes="(min-width: 1024px) 600px, 100vw" /></div>
          </div>
          <div v-reveal class="aspect-square overflow-hidden rounded-2xl"><Pic name="showroom-2" alt="Buyer meeting room with garment racks" sizes="300px" /></div>
          <div v-reveal="{ delay: 0.1 }" class="flex aspect-square flex-col justify-between rounded-2xl bg-leaf p-6 text-white">
            <AppIcon name="globe" :size="34" class="text-lime" />
            <div>
              <p class="font-head text-[17px] font-semibold">Exporting to</p>
              <p class="mt-1 text-[15px] text-white/80">{{ company.markets.join(' \u00b7 ') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- numbers -->
    <section class="bg-ink py-16 text-white">
      <div class="wrap grid grid-cols-2 gap-y-10 lg:grid-cols-4">
        <div v-for="(s, i) in stats" :key="s.label" v-reveal="{ delay: i * 0.08 }" class="border-l border-white/15 pl-6">
          <p v-count class="font-head text-[44px] font-bold leading-none sm:text-[56px]" style="font-stretch: 112%">{{ s.value }}</p>
          <p class="mt-3 text-[14px] text-white/60">{{ s.label }}</p>
        </div>
      </div>
    </section>

    <!-- timeline -->
    <section class="knit py-24 sm:py-32">
      <div class="wrap">
        <h2 v-split class="display h-section max-w-3xl">How the group grew</h2>
        <ol class="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          <span v-grow class="absolute top-[26px] right-0 left-0 hidden h-[2px] bg-leaf/30 lg:block" aria-hidden="true" />
          <li v-for="(t, i) in timeline" :key="t.year" v-reveal="{ delay: i * 0.12 }" class="relative pl-10 lg:pl-0">
            <span class="absolute top-[18px] left-0 grid size-[18px] place-items-center rounded-full bg-leaf ring-[6px] ring-paper lg:relative lg:top-auto lg:mb-6 lg:mt-[17px]" aria-hidden="true" />
            <p class="font-head text-[34px] font-bold leading-none text-leaf" style="font-stretch: 112%">{{ t.year }}</p>
            <h3 class="mt-3 font-head text-[19px] font-semibold">{{ t.title }}</h3>
            <p class="mt-2 text-[15px]">{{ t.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- vision & mission -->
    <section class="rings bg-coal py-24 text-white/75 sm:py-32">
      <div class="wrap grid gap-16 lg:grid-cols-2">
        <div>
          <h2 v-split class="display h-section text-white">Our vision</h2>
          <blockquote v-reveal class="mt-8 border-l-4 border-lime pl-6 font-head text-[22px] font-medium leading-snug text-white sm:text-[26px]">
            &ldquo;{{ about.vision }}&rdquo;
          </blockquote>
          <ul v-reveal class="mt-10 space-y-4">
            <li v-for="v in about.visionPoints" :key="v" data-stagger class="flex gap-4">
              <span class="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-lime/15 text-lime"><AppIcon name="check" :size="14" /></span>
              <span>{{ v }}</span>
            </li>
          </ul>
        </div>
        <div>
          <h2 v-split class="display h-section text-white">Quality mission</h2>
          <p v-reveal class="lead mt-8 text-white/85">{{ about.missionIntro }}</p>
          <ol v-reveal class="mt-8 space-y-px overflow-hidden rounded-2xl">
            <li v-for="(m, i) in about.mission" :key="m" data-stagger class="flex gap-5 bg-white/[0.04] p-5 transition hover:bg-white/[0.08]">
              <span class="font-head text-[15px] font-bold text-lime">{{ String(i + 1).padStart(2, '0') }}</span>
              <span>{{ m }}</span>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- strengths -->
    <section class="py-24 sm:py-32">
      <div class="wrap grid gap-14 lg:grid-cols-[1fr_1.3fr]">
        <div class="lg:sticky lg:top-32 lg:self-start">
          <h2 v-split class="display h-section">Why buyers stay with us</h2>
          <div v-reveal="'clip'" class="mt-10 aspect-[4/3] overflow-hidden rounded-2xl">
            <Pic name="ironing" alt="Finishing and inspection in the ironing section" sizes="(min-width: 1024px) 500px, 100vw" />
          </div>
        </div>
        <div class="space-y-6">
          <article v-for="(s, i) in about.strengths" :key="i" v-reveal class="rounded-2xl border border-line p-8 transition duration-500 hover:border-leaf/40 hover:shadow-[0_20px_40px_-24px_rgba(10,138,60,.35)]">
            <h3 class="font-head text-[22px] font-semibold">{{ ['Experts at every stage', 'Inspection you can verify', 'Everything under one roof'][i] }}</h3>
            <p class="mt-3">{{ s }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- values -->
    <section class="bg-paper py-24 sm:py-32">
      <div class="wrap">
        <div class="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 v-split class="display h-section">What we value</h2>
          <p v-reveal class="max-w-lg lg:justify-self-end">Our values and principles are the cornerstones of what we have built. We want to be ethical, socially responsible and a good citizen.</p>
        </div>
        <div v-reveal class="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="v in values" :key="v.title" data-stagger class="group relative bg-white p-8 transition-colors duration-500 hover:bg-ink">
            <span class="absolute top-0 left-0 h-1 w-0 bg-lime transition-all duration-700 group-hover:w-full" />
            <h3 class="font-head text-[21px] font-semibold transition-colors group-hover:text-white">{{ v.title }}</h3>
            <p class="mt-3 text-[15px] transition-colors group-hover:text-white/70">{{ v.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- leadership -->
    <section id="leadership" class="scroll-mt-20 py-24 sm:py-32">
      <div class="wrap">
        <h2 v-split class="display h-section">Board of directors</h2>
        <div v-reveal class="mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
          <article v-for="d in directors" :key="d.name" data-stagger class="group min-w-0 rounded-3xl bg-paper px-5 py-8 text-center sm:p-8 transition duration-500 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(16,21,18,.35)]">
            <div class="mx-auto aspect-square w-44 overflow-hidden rounded-full ring-4 ring-white transition duration-500 group-hover:ring-lime">
              <img :src="`/images/people/${d.img}.webp`" :alt="d.name" loading="lazy" class="h-full w-full object-cover transition duration-700 group-hover:scale-105">
            </div>
            <h3 class="mt-6 font-head text-[22px] font-semibold">{{ d.name }}</h3>
            <p class="mt-1 text-leaf">{{ d.role }}</p>
            <a :href="`mailto:${d.email}`" class="mt-4 inline-flex max-w-full items-center gap-2 text-[14px] text-body transition hover:text-leaf"><AppIcon name="mail" :size="15" class="shrink-0" /><span class="break-all">{{ d.email }}</span></a>
          </article>
        </div>

        <h2 v-reveal class="mt-24 font-head text-[28px] font-semibold">Management</h2>
        <div class="mt-8 grid gap-5 md:grid-cols-2">
          <article v-for="m in management" :key="m.name" v-reveal class="flex flex-col justify-between gap-4 rounded-2xl border border-line p-7 sm:flex-row sm:items-center">
            <div>
              <h3 class="font-head text-[20px] font-semibold">{{ m.name }}</h3>
              <p class="mt-1 text-[15px]">{{ m.role }}</p>
            </div>
            <a :href="`tel:${m.phoneHref}`" class="btn-dark !px-5 !py-2.5 text-[14px]"><AppIcon name="phone" :size="15" />{{ m.phone }}</a>
          </article>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
