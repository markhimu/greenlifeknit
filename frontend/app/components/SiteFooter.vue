<script setup lang="ts">
import { company, nav, units } from '~/data/site'
const year = new Date().getFullYear()
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <footer class="relative overflow-hidden bg-ink text-white/70">
    <!-- oversized wordmark that slides as the footer comes into view -->
    <div class="pointer-events-none absolute -bottom-[0.18em] left-0 right-0 select-none overflow-hidden whitespace-nowrap">
      <p v-reveal class="display text-center text-[12.5vw] leading-none text-white/[0.035]">Green Life</p>
    </div>

    <div class="wrap relative grid gap-12 pt-20 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
      <div>
        <BrandLogo />
        <p class="mt-6 max-w-sm text-[15px] leading-relaxed">
          Knit composite garment manufacturer and exporter from Ashulia, Dhaka. Knitting, dyeing, printing, embroidery, washing and sewing, all under one roof since {{ company.founded }}.
        </p>
        <a :href="company.profilePdf" target="_blank" rel="noopener" class="btn-line mt-7 !py-3 text-[14px]">
          <AppIcon name="download" :size="17" /> Company profile (PDF)
        </a>
      </div>

      <div>
        <h3 class="font-head text-[15px] font-semibold text-white">Company</h3>
        <ul class="mt-5 space-y-2.5 text-[15px]">
          <li v-for="n in nav" :key="n.to"><NuxtLink :to="n.to" class="transition hover:text-lime">{{ n.label }}</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3 class="font-head text-[15px] font-semibold text-white">Facilities</h3>
        <ul class="mt-5 space-y-2.5 text-[15px]">
          <li v-for="u in units" :key="u.id"><NuxtLink :to="`/facilities#${u.id}`" class="transition hover:text-lime">{{ u.title }}</NuxtLink></li>
        </ul>
      </div>

      <div class="space-y-6 text-[15px]">
        <div v-for="o in [company.headOffice, company.factory]" :key="o.title">
          <h3 class="font-head text-[15px] font-semibold text-white">{{ o.title }}</h3>
          <p class="mt-2 leading-relaxed"><span v-for="l in o.lines" :key="l" class="block">{{ l }}</span></p>
          <a :href="`tel:${o.phoneHref}`" class="mt-1 inline-flex items-center gap-2 transition hover:text-lime"><AppIcon name="phone" :size="15" />{{ o.phone }}</a>
        </div>
        <a :href="`mailto:${company.email}`" class="inline-flex items-center gap-2 text-lime transition hover:text-white"><AppIcon name="mail" :size="16" />{{ company.email }}</a>
      </div>
    </div>

    <div class="relative border-t border-white/10">
      <div class="wrap flex flex-col items-start justify-between gap-4 py-6 text-[13.5px] sm:flex-row sm:items-center">
        <p>&copy; {{ year }} {{ company.name }} All rights reserved.</p>
        <button type="button" class="group inline-flex items-center gap-2 transition hover:text-lime" @click="toTop">
          Back to top
          <span class="grid size-8 place-items-center rounded-full border border-white/20 transition group-hover:-translate-y-1 group-hover:border-lime"><AppIcon name="arrow-up" :size="15" /></span>
        </button>
      </div>
    </div>
  </footer>
</template>
