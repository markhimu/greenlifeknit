<script setup lang="ts">
import { company, people, stats } from '~/data/site'
import { about } from '~/data/pages'

useSeoMeta({ title: () => about.seoTitle, description: () => about.seoDescription, ogDescription: () => about.seoDescription })

const a = about
const board = computed(() => people.filter((p) => p.group === 'board'))
const management = computed(() => people.filter((p) => p.group === 'management'))
</script>

<template>
  <div>
    <PageHero :title="a.hero.title" :text="a.hero.text" :img="a.hero.image" :alt="a.hero.imageAlt"  />

    <!-- story -->
    <section class="py-24 sm:py-32">
      <div class="wrap grid gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 v-split class="display h-section">{{ a.story.title }}</h2>
          <p v-reveal class="lead mt-8 text-ink">{{ a.story.intro }}</p>
          <p v-for="(p, i) in a.story.paragraphs" :key="i" v-reveal class="mt-5">{{ p }}</p>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div v-reveal="'clip'" class="col-span-2 aspect-[16/10] overflow-hidden rounded-2xl">
            <div v-parallax="10" class="h-full w-full"><Pic :name="a.story.image" :alt="a.story.imageAlt" sizes="(min-width: 1024px) 600px, 100vw" /></div>
          </div>
          <div v-reveal class="aspect-square overflow-hidden rounded-2xl"><Pic :name="a.story.image2" :alt="a.story.image2Alt" sizes="300px" /></div>
          <div v-reveal="{ delay: 0.1 }" class="flex aspect-square flex-col justify-between rounded-2xl bg-leaf p-6 text-white">
            <AppIcon name="globe" :size="34" class="text-lime" />
            <div>
              <p class="font-head text-[17px] font-semibold">{{ a.story.exportTitle }}</p>
              <p class="mt-1 text-[15px] text-white/80">{{ company.markets.join(' \u00b7 ') }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- numbers -->
    <section class="bg-ink py-16 text-white">
      <div class="wrap grid grid-cols-2 gap-y-10 lg:grid-cols-4">
        <div v-for="(s, i) in stats" :key="i" v-reveal="{ delay: i * 0.08 }" class="border-l border-white/15 pl-6">
          <p v-count class="font-head text-[44px] font-bold leading-none sm:text-[56px]" style="font-stretch: 112%">{{ s.value }}</p>
          <p class="mt-3 text-[14px] text-white/60">{{ s.label }}</p>
        </div>
      </div>
    </section>

    <!-- timeline -->
    <section class="knit py-24 sm:py-32">
      <div class="wrap">
        <h2 v-split class="display h-section max-w-3xl">{{ a.timeline.title }}</h2>
        <ol class="relative mt-16 grid gap-10 lg:[grid-template-columns:repeat(var(--n),minmax(0,1fr))] lg:gap-6" :style="{ '--n': a.timeline.items.length }">
          <span v-grow class="absolute top-[26px] right-0 left-0 hidden h-[2px] bg-leaf/30 lg:block" aria-hidden="true" />
          <li v-for="(t, i) in a.timeline.items" :key="i" v-reveal="{ delay: i * 0.12 }" class="relative pl-10 lg:pl-0">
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
          <h2 v-split class="display h-section text-white">{{ a.vision.title }}</h2>
          <blockquote v-reveal class="mt-8 border-l-4 border-lime pl-6 font-head text-[22px] font-medium leading-snug text-white sm:text-[26px]">
            &ldquo;{{ a.vision.quote }}&rdquo;
          </blockquote>
          <ul v-reveal class="mt-10 space-y-4">
            <li v-for="(v, i) in a.vision.points" :key="i" data-stagger class="flex gap-4">
              <span class="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-lime/15 text-lime"><AppIcon name="check" :size="14" /></span>
              <span>{{ v }}</span>
            </li>
          </ul>
        </div>
        <div>
          <h2 v-split class="display h-section text-white">{{ a.mission.title }}</h2>
          <p v-reveal class="lead mt-8 text-white/85">{{ a.mission.intro }}</p>
          <ol v-reveal class="mt-8 space-y-px overflow-hidden rounded-2xl">
            <li v-for="(m, i) in a.mission.points" :key="i" data-stagger class="flex gap-5 bg-white/[0.04] p-5 transition hover:bg-white/[0.08]">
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
          <h2 v-split class="display h-section">{{ a.strengths.title }}</h2>
          <div v-reveal="'clip'" class="mt-10 aspect-[4/3] overflow-hidden rounded-2xl">
            <Pic :name="a.strengths.image" :alt="a.strengths.imageAlt" sizes="(min-width: 1024px) 500px, 100vw" />
          </div>
        </div>
        <div class="space-y-6">
          <article v-for="(s, i) in a.strengths.items" :key="i" v-reveal class="rounded-2xl border border-line p-8 transition duration-500 hover:border-leaf/40 hover:shadow-[0_20px_40px_-24px_rgba(10,138,60,.35)]">
            <h3 class="font-head text-[22px] font-semibold">{{ s.title }}</h3>
            <p class="mt-3">{{ s.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- values -->
    <section class="bg-paper py-24 sm:py-32">
      <div class="wrap">
        <div class="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 v-split class="display h-section">{{ a.values.title }}</h2>
          <p v-reveal class="max-w-lg lg:justify-self-end">{{ a.values.text }}</p>
        </div>
        <div v-reveal class="mt-14 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="(v, i) in a.values.items" :key="i" data-stagger class="group relative bg-white p-8 transition-colors duration-500 hover:bg-ink">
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
        <h2 v-split class="display h-section">{{ a.leadership.boardTitle }}</h2>
        <div v-reveal class="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8" :class="board.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'">
          <article v-for="(d, i) in board" :key="i" data-stagger class="group min-w-0 overflow-hidden rounded-3xl bg-paper transition duration-500 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(16,21,18,.35)]">
            <div class="relative aspect-[4/5] overflow-hidden bg-line">
              <div class="h-full w-full transition duration-700 group-hover:scale-[1.04]">
                <Pic v-if="d.img" :name="d.img" :alt="d.name" sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 100vw" />
              </div>
              <span class="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lime transition-transform duration-500 group-hover:scale-x-100" />
            </div>
            <div class="p-6">
              <h3 class="font-head text-[19px] font-semibold leading-snug">{{ d.name }}</h3>
              <p class="mt-1 text-leaf">{{ d.role }}</p>
              <a v-if="d.email" :href="`mailto:${d.email}`" class="mt-3 inline-flex max-w-full items-center gap-2 text-[14px] text-body transition hover:text-leaf"><AppIcon name="mail" :size="15" class="shrink-0" /><span class="break-all">{{ d.email }}</span></a>
              <a v-if="d.phone" :href="telHref(d.phone)" class="mt-2 flex items-center gap-2 text-[14px] text-body transition hover:text-leaf"><AppIcon name="phone" :size="15" class="shrink-0" />{{ d.phone }}</a>
            </div>
          </article>
        </div>

        <template v-if="management.length">
          <h2 v-reveal class="mt-24 font-head text-[28px] font-semibold">{{ a.leadership.managementTitle }}</h2>
          <div class="mt-8 grid gap-5 md:grid-cols-2">
            <article v-for="(m, i) in management" :key="i" v-reveal class="flex flex-col justify-between gap-4 rounded-2xl border border-line p-7 sm:flex-row sm:items-center">
              <div class="flex min-w-0 items-center gap-4">
                <span v-if="m.img" class="size-14 shrink-0 overflow-hidden rounded-full bg-paper"><Pic :name="m.img" :alt="m.name" sizes="56px" /></span>
                <div class="min-w-0">
                  <h3 class="font-head text-[20px] font-semibold">{{ m.name }}</h3>
                  <p class="mt-1 text-[15px]">{{ m.role }}</p>
                </div>
              </div>
              <a v-if="m.phone" :href="telHref(m.phone)" class="btn-dark !px-5 !py-2.5 text-[14px]"><AppIcon name="phone" :size="15" />{{ m.phone }}</a>
              <a v-else-if="m.email" :href="`mailto:${m.email}`" class="btn-dark !px-5 !py-2.5 text-[14px]"><AppIcon name="mail" :size="15" />{{ m.email }}</a>
            </article>
          </div>
        </template>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
