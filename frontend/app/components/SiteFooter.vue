<script setup lang="ts">
import { company, nav, units } from '~/data/site'
import { footer } from '~/data/pages'
const year = new Date().getFullYear()
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <footer class="relative overflow-hidden bg-ink text-white/70">
    <!-- oversized wordmark that slides as the footer comes into view -->
    <div class="pointer-events-none absolute -bottom-[0.18em] left-0 right-0 select-none overflow-hidden whitespace-nowrap">
      <p v-reveal class="display text-center text-[12.5vw] leading-none text-white/[0.035]">{{ footer.wordmark }}</p>
    </div>

    <div class="wrap relative grid gap-12 pt-20 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
      <div>
        <BrandLogo />
        <p class="mt-6 max-w-sm text-[15px] leading-relaxed">{{ footer.text }}</p>
        <a :href="company.profilePdf" target="_blank" rel="noopener" class="btn-line mt-7 !py-3 text-[14px]">
          <AppIcon name="download" :size="17" /> {{ footer.profileLabel }}
        </a>
      </div>

      <div>
        <h3 class="font-head text-[15px] font-semibold text-white">{{ footer.menuTitle }}</h3>
        <ul class="mt-5 space-y-2.5 text-[15px]">
          <li v-for="n in nav" :key="n.to"><NuxtLink :to="n.to" class="transition hover:text-lime">{{ n.label }}</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3 class="font-head text-[15px] font-semibold text-white">{{ footer.facilitiesTitle }}</h3>
        <ul class="mt-5 space-y-2.5 text-[15px]">
          <li v-for="u in units" :key="u.id"><NuxtLink :to="`/facilities#${u.id}`" class="transition hover:text-lime">{{ u.title }}</NuxtLink></li>
        </ul>
      </div>

      <div class="space-y-6 text-[15px]">
        <div v-for="o in company.offices" :key="o.title">
          <h3 class="font-head text-[15px] font-semibold text-white">{{ o.title }}</h3>
          <p class="mt-2 leading-relaxed"><span v-for="l in o.lines" :key="l" class="block">{{ l }}</span></p>
          <a v-if="o.phone" :href="telHref(o.phone)" class="mt-1 inline-flex items-center gap-2 transition hover:text-lime"><AppIcon name="phone" :size="15" />{{ o.phone }}</a>
        </div>
        <a :href="`mailto:${company.email}`" class="inline-flex items-center gap-2 text-lime transition hover:text-white"><AppIcon name="mail" :size="16" />{{ company.email }}</a>
      </div>
    </div>

    <div class="relative border-t border-white/10">
      <div class="wrap flex flex-col items-start justify-between gap-4 py-6 text-[13.5px] sm:flex-row sm:items-center">
        <p>&copy; {{ year }} {{ company.name }} {{ footer.rights }}</p>
        <div class="flex flex-wrap items-center gap-x-8 gap-y-3">
          <!-- developer credit (fixed, not edited in the admin panel) -->
          <p class="inline-flex items-center gap-1.5">
            Made with
            <svg class="credit-heart size-[15px] text-[#ff3b3b]" viewBox="0 0 24 24" fill="currentColor" aria-label="love" role="img"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.6 2.9 4.5 6.7 4.5c2.1 0 3.6 1.1 4.6 2.6.3.5 1.1.5 1.4 0 1-1.5 2.5-2.6 4.6-2.6 3.8 0 5.8 4.1 4.3 7.4C19.5 16.4 12 21 12 21Z" /></svg>
            by
            <a href="https://creativetechpark.com/" title="Web Design Company in Bangladesh" target="_blank" rel="noopener" class="font-medium text-[#ff5a5a] transition hover:text-white">Creative Tech Park</a>
          </p>
          <button type="button" class="group inline-flex items-center gap-2 transition hover:text-lime" @click="toTop">
            {{ footer.backToTop }}
            <span class="grid size-8 place-items-center rounded-full border border-white/20 transition group-hover:-translate-y-1 group-hover:border-lime"><AppIcon name="arrow-up" :size="15" /></span>
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.credit-heart { animation: credit-beat 1.6s ease-in-out infinite; transform-origin: center; }
@keyframes credit-beat { 0%, 60%, 100% { transform: scale(1); } 15% { transform: scale(1.22); } 30% { transform: scale(.96); } 45% { transform: scale(1.12); } }
@media (prefers-reduced-motion: reduce) { .credit-heart { animation: none; } }
</style>
