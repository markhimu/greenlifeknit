<script setup lang="ts">
import { certifications, principles, welfare } from '~/data/site'

useSeoMeta({
  title: 'Sustainability, Compliance and Certifications',
  description: 'Green Life Knit Composite certifications and audits: amfori BSCI, WRAP, SMETA, RSC, CTPAT, OEKO-TEX, GOTS, GRS, OCS, RCS, Better Cotton, ZDHC Gateway, ISO 14001 and Higg Index. Our labour, safety and environment practices.',
})

const pillars = [
  { icon: 'leaf', title: 'Responsible fibre', text: 'Organic (GOTS, OCS), recycled (GRS, RCS) and Better Cotton programmes, with certified material traced through to the finished garment.', img: 'cotton-ripe' },
  { icon: 'drop', title: 'Clean water', text: 'A biological effluent treatment plant handles water from dyeing and washing. Chemicals are managed to the ZDHC MRSL through Gateway.', img: 'etp' },
  { icon: 'users', title: 'Safe, fair workplaces', text: 'Audited by amfori BSCI, WRAP, SMETA and the RMG Sustainability Council. Wages, hours and age checks follow Bangladesh law.', img: 'sewing-2' },
]
</script>

<template>
  <div>
    <PageHero
      title="Made responsibly, and audited"
      text="Nineteen certifications and audits, a biological ETP on site and labour practices that follow the law of Bangladesh to the letter."
      img="cotton-ripe"
      alt="Ripe cotton field"
      crumb="Sustainability"
    />

    <!-- pillars -->
    <section class="py-24 sm:py-32">
      <div class="wrap">
        <h2 v-split class="display h-section max-w-3xl">Three things we hold ourselves to</h2>
        <div v-reveal class="mt-14 grid gap-6 lg:grid-cols-3">
          <article v-for="p in pillars" :key="p.title" data-stagger class="group overflow-hidden rounded-3xl bg-paper">
            <div class="aspect-[16/10] overflow-hidden">
              <div class="h-full w-full transition duration-[1.2s] ease-(--ease-out-soft) group-hover:scale-105"><Pic :name="p.img" :alt="p.title" sizes="(min-width: 1024px) 420px, 100vw" /></div>
            </div>
            <div class="p-8">
              <span class="grid size-12 place-items-center rounded-full bg-leaf text-white"><AppIcon :name="p.icon" :size="22" /></span>
              <h3 class="mt-5 font-head text-[23px] font-semibold">{{ p.title }}</h3>
              <p class="mt-3 text-[15px]">{{ p.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- certifications -->
    <section id="certifications" class="scroll-mt-20 bg-paper py-24 sm:py-32">
      <div class="wrap">
        <div class="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 v-split class="display h-section">Certifications and audits</h2>
          <p v-reveal class="max-w-lg lg:justify-self-end">Certificates and audit reports are available to buyers on request. Contact the head office for current copies and scope.</p>
        </div>
        <ul v-reveal class="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          <li
            v-for="c in certifications"
            :key="c.file"
            data-stagger
            class="group flex flex-col items-center justify-between gap-4 rounded-2xl border border-line bg-white p-6 text-center transition duration-500 hover:-translate-y-1 hover:border-leaf/40 hover:shadow-[0_20px_40px_-24px_rgba(10,138,60,.4)]"
          >
            <div class="grid h-24 w-full place-items-center">
              <img :src="`/images/certs/${c.file}.webp`" :alt="c.name" loading="lazy" class="max-h-24 max-w-full object-contain transition duration-500 group-hover:scale-105">
            </div>
            <p class="text-[13.5px] leading-snug text-ink">{{ c.name }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ETP feature -->
    <section class="relative isolate overflow-hidden bg-ink py-24 text-white/75 sm:py-32">
      <div class="wrap grid gap-14 lg:grid-cols-2 lg:items-center">
        <div v-reveal="'clip'" class="aspect-[4/3] overflow-hidden rounded-2xl">
          <div v-parallax="12" class="h-full w-full"><Pic name="etp" alt="Biological effluent treatment plant" sizes="(min-width: 1024px) 620px, 100vw" /></div>
        </div>
        <div>
          <h2 v-split class="display h-section text-white">Water goes back cleaner</h2>
          <p v-reveal class="lead mt-6 text-white/85">Water from the dye house and the washing plant runs through our biological effluent treatment plant before discharge.</p>
          <p v-reveal class="mt-5">We hold the licences local regulation requires and comply with every environmental rule that applies to us. The plant sits in a planted courtyard inside the factory compound.</p>
        </div>
      </div>
    </section>

    <!-- principles -->
    <section class="py-24 sm:py-32">
      <div class="wrap grid gap-14 lg:grid-cols-[1fr_1.6fr]">
        <div class="lg:sticky lg:top-28 lg:self-start">
          <h2 v-split class="display h-section">Guiding principles and practices</h2>
          <p v-reveal class="mt-6 max-w-md">Our employees are our strongest asset. We keep every workplace safe, comfortable and productive, and we put the rules in writing.</p>
        </div>
        <div v-reveal class="divide-y divide-line border-y border-line">
          <details v-for="(p, i) in principles" :key="p.title" data-stagger class="group" :open="i === 0">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
              <h3 class="font-head text-[19px] font-semibold transition group-hover:text-leaf">{{ p.title }}</h3>
              <span class="grid size-8 shrink-0 place-items-center rounded-full border border-line transition duration-300 group-open:rotate-45 group-open:border-leaf group-open:bg-leaf group-open:text-white"><AppIcon name="plus" :size="15" /></span>
            </summary>
            <p class="max-w-2xl pb-6">{{ p.text }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- welfare -->
    <section class="bg-paper py-24 sm:py-28">
      <div class="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 v-split class="display h-section">Health, safety and welfare</h2>
          <ul v-reveal class="mt-10 grid gap-4 sm:grid-cols-2">
            <li v-for="w in welfare" :key="w" data-stagger class="flex gap-3 rounded-xl bg-white p-5">
              <span class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-leaf/10 text-leaf"><AppIcon name="check" :size="14" /></span>
              <span class="text-[15px] text-ink">{{ w }}</span>
            </li>
          </ul>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div v-reveal="'clip'" class="aspect-[3/4] overflow-hidden rounded-2xl"><Pic name="sewing" alt="Bright, well-lit sewing floor" sizes="300px" /></div>
          <div v-reveal="{ delay: 0.15 }" class="mt-12 aspect-[3/4] overflow-hidden rounded-2xl"><Pic name="knitting-floor" alt="Marked walkways and exit signs on the knitting floor" sizes="300px" /></div>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
