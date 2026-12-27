<script setup lang="ts">
import { company, units } from '~/data/site'
import { facilities } from '~/data/pages'

useSeoMeta({ title: () => facilities.seoTitle, description: () => facilities.seoDescription, ogDescription: () => facilities.seoDescription })

const f = facilities
const active = ref(units[0]?.id ?? '')
const shown = reactive<Record<string, number>>(Object.fromEntries(units.map((u) => [u.id, 0])))
const photo = (u: (typeof units)[number]) => u.photos[shown[u.id] ?? 0] ?? u.photos[0]

let io: IntersectionObserver | undefined
const onTop = () => { if (window.scrollY < 500 && units[0]) active.value = units[0].id }
onMounted(() => {
  io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) active.value = e.target.id
  }, { rootMargin: '-45% 0px -50% 0px' })
  units.forEach((u) => { const el = document.getElementById(u.id); if (el) io!.observe(el) })
  window.addEventListener('scroll', onTop, { passive: true })
})
onBeforeUnmount(() => { io?.disconnect(); window.removeEventListener('scroll', onTop) })
</script>

<template>
  <div>
    <PageHero :title="f.hero.title" :text="f.hero.text" :img="f.hero.image" :alt="f.hero.imageAlt" />

    <!-- unit tabs -->
    <div class="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur-md">
      <nav class="wrap flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]" aria-label="Units">
        <a
          v-for="u in units"
          :key="u.id"
          :href="`#${u.id}`"
          class="shrink-0 rounded-full px-4 py-2 font-head text-[14px] font-medium transition"
          :class="active === u.id ? 'bg-ink text-white' : 'text-body hover:bg-paper hover:text-ink'"
        >{{ u.title }}</a>
      </nav>
    </div>

    <section
      v-for="(u, i) in units"
      :id="u.id"
      :key="u.id"
      class="scroll-mt-16 py-20 sm:py-28"
      :class="i % 2 ? 'bg-paper' : 'bg-white'"
    >
      <div class="wrap grid gap-12 lg:grid-cols-2 lg:gap-16" :class="i % 2 ? 'lg:[&>*:first-child]:order-2' : ''">
        <!-- gallery -->
        <div class="lg:sticky lg:top-24 lg:self-start">
          <div v-reveal="'clip'" class="relative aspect-[4/3] overflow-hidden rounded-2xl bg-coal">
            <Transition name="swap" mode="out-in">
              <div v-if="photo(u)" :key="shown[u.id]" class="absolute inset-0">
                <Pic :name="photo(u)!.name" :alt="photo(u)!.alt" sizes="(min-width: 1024px) 620px, 100vw" />
              </div>
            </Transition>
            <span v-if="photo(u)?.alt" class="absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-[13px] text-white backdrop-blur">{{ photo(u)!.alt }}</span>
          </div>
          <div v-if="u.photos.length > 1" class="mt-3 grid grid-cols-5 gap-3">
            <button
              v-for="(p, pi) in u.photos"
              :key="pi"
              type="button"
              class="aspect-[4/3] overflow-hidden rounded-lg ring-2 ring-offset-2 transition"
              :class="shown[u.id] === pi ? 'ring-leaf' : 'ring-transparent opacity-60 hover:opacity-100'"
              :aria-label="p.alt"
              @click="shown[u.id] = pi"
            >
              <img :src="imgSrc(p.name, true)" alt="" loading="lazy" class="h-full w-full object-cover">
            </button>
          </div>
        </div>

        <!-- copy -->
        <div>
          <h2 v-split class="display text-[32px] sm:text-[42px]">{{ u.title }}</h2>
          <p v-reveal class="lead mt-6">{{ u.summary }}</p>

          <table v-reveal class="spec mt-8 w-full">
            <tbody>
              <tr v-if="u.name"><th scope="row">{{ f.unitLabel }}</th><td>{{ u.name }}</td></tr>
              <tr v-for="(r, ri) in u.facts" :key="ri"><th scope="row">{{ r.label }}</th><td>{{ r.value }}</td></tr>
            </tbody>
          </table>

          <details v-if="u.machines?.length" v-reveal class="group mt-8 overflow-hidden rounded-2xl border border-line bg-white">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-head text-[16px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {{ f.machineryLabel }} ({{ u.machines.length }})
              <span class="grid size-8 place-items-center rounded-full bg-paper transition duration-300 group-open:rotate-45 group-open:bg-leaf group-open:text-white"><AppIcon name="plus" :size="16" /></span>
            </summary>
            <div class="overflow-x-auto border-t border-line">
              <table class="w-full min-w-[520px] text-left text-[14px]">
                <thead class="bg-paper text-[13px] text-mute">
                  <tr>
                    <th class="px-6 py-3 font-medium">{{ f.machineColumns.type }}</th>
                    <th class="px-4 py-3 font-medium">{{ f.machineColumns.model }}</th>
                    <th v-if="u.machines.some((m) => m.qty)" class="px-4 py-3 font-medium">{{ f.machineColumns.qty }}</th>
                    <th class="px-6 py-3 font-medium">{{ f.machineColumns.origin }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(m, mi) in u.machines" :key="mi" class="border-t border-line">
                    <td class="px-6 py-3 text-ink">{{ m.type }}</td>
                    <td class="px-4 py-3">{{ m.model }}</td>
                    <td v-if="u.machines.some((x) => x.qty)" class="px-4 py-3">{{ m.qty }}</td>
                    <td class="px-6 py-3">{{ m.origin }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </div>
    </section>

    <!-- at a glance -->
    <section class="bg-ink py-24 text-white/75">
      <div class="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 v-split class="display h-section text-white">{{ f.glance.title }}</h2>
          <p v-reveal class="mt-6 max-w-md">{{ f.glance.text }}</p>
          <a v-if="company.profilePdf" v-reveal :href="company.profilePdf" target="_blank" rel="noopener" class="btn-lime mt-8"><AppIcon name="download" :size="17" /> {{ f.glance.buttonLabel }}</a>
        </div>
        <dl v-reveal class="divide-y divide-white/10 border-y border-white/10">
          <div v-for="(r, ri) in f.glance.rows" :key="ri" data-stagger class="grid gap-1 py-4 sm:grid-cols-[180px_1fr]">
            <dt class="text-[14px] text-white/50">{{ r.label }}</dt>
            <dd class="text-white">{{ r.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
.swap-enter-active, .swap-leave-active { transition: opacity .45s ease, transform .7s cubic-bezier(.22,1,.36,1); }
.swap-enter-from { opacity: 0; transform: scale(1.06); }
.swap-leave-to { opacity: 0; }
</style>
