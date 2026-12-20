<script setup lang="ts">
import { about, capacities, certifications, directors, productCats, products } from '~/data/site'

useSeoMeta({
  title: 'Knit Composite Garment Manufacturer in Bangladesh',
  ogTitle: 'Green Life Knit Composite Ltd. | One Stop Knit Solution',
})

// two shots per category: the second fades in on hover
const catShots = Object.fromEntries(productCats.map((c) => {
  const list = products.filter((p) => p.cat === c.id)
  const pick: Record<string, [number, number]> = { polo: [7, 4], tee: [3, 11], hoodie: [1, 12] }
  const [a, b] = pick[c.id]!
  return [c.id, [list[a]!.img, list[b]!.img]]
}))
</script>

<template>
  <div>
    <HomeHeroVideo />

    <!-- intro -->
    <section class="rings relative overflow-hidden bg-coal py-24 text-white/75 sm:py-32">
      <div class="wrap grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h2 v-split class="display h-section text-white">A knitwear exporter that owns every step</h2>
          <p v-reveal class="lead mt-8 text-white/85">{{ about.intro }}</p>
          <p v-reveal class="mt-5">{{ about.body[0] }}</p>
          <div v-reveal class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <NuxtLink to="/about" class="btn-lime">About Green Life <AppIcon name="arrow" :size="18" /></NuxtLink>
            <NuxtLink to="/about#leadership" class="font-head font-semibold text-white underline decoration-lime decoration-2 underline-offset-8 transition hover:text-lime">Meet the board</NuxtLink>
          </div>
        </div>

        <div class="relative pb-16 lg:pb-24">
          <div v-reveal="'clip'" class="relative aspect-[4/3] w-[88%] overflow-hidden rounded-2xl">
            <div v-parallax="12" class="h-full w-full"><Pic name="building" alt="Green Life factory building in Ashulia" sizes="(min-width: 1024px) 560px, 90vw" /></div>
          </div>
          <div v-reveal="{ delay: 0.25 }" class="absolute right-0 bottom-0 w-[56%] overflow-hidden rounded-2xl border-[6px] border-coal shadow-2xl">
            <div class="aspect-[4/3]"><Pic name="showroom" alt="Sample showroom and buyer meeting room" sizes="360px" /></div>
          </div>
          <!-- rotating seal -->
          <div class="absolute top-[58%] left-[-6%] hidden size-36 sm:block lg:left-[-10%]" aria-hidden="true">
            <svg viewBox="0 0 120 120" class="spin-slow absolute inset-0 text-lime">
              <defs><path id="seal" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
              <text font-size="10.5" letter-spacing="2.6" fill="currentColor" font-family="Archivo" font-weight="600">
                <textPath href="#seal">ONE STOP KNIT SOLUTION &#8226; SINCE 2010 &#8226;</textPath>
              </text>
            </svg>
            <span class="absolute inset-[30%] grid place-items-center rounded-full bg-lime font-head text-[22px] font-extrabold text-ink">GL</span>
          </div>
        </div>
      </div>
    </section>

    <!-- capacity tiles -->
    <section class="bg-ink py-24 sm:py-28">
      <div class="wrap">
        <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 v-split class="display h-section max-w-3xl text-white">What our floors turn out every day</h2>
          <NuxtLink v-reveal to="/facilities" class="link-arrow !text-lime">All facilities and machinery <AppIcon name="arrow" :size="18" /></NuxtLink>
        </div>

        <div v-reveal class="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <NuxtLink
            v-for="c in capacities"
            :key="c.id"
            data-stagger
            :to="`/facilities#${c.id === 'cutting' ? 'sewing' : c.id}`"
            class="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl p-4 sm:p-6"
          >
            <div class="absolute inset-0 -z-10 transition-transform duration-[1.2s] ease-(--ease-out-soft) group-hover:scale-110">
              <Pic :name="c.img" :alt="c.title" sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw" />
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
          <h2 v-split class="display h-section">Knitwear for men, women and kids</h2>
          <p v-reveal class="max-w-lg text-[16px] lg:justify-self-end">Polos, tees, hoodies, jackets and sweatshirts, made from our own knitted and dyed fabric and finished with print, embroidery or wash.</p>
        </div>
        <div v-reveal class="mt-14 grid gap-5 sm:grid-cols-3">
          <NuxtLink
            v-for="c in productCats"
            :key="c.id"
            data-stagger
            :to="`/products?type=${c.id}`"
            class="group block"
          >
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#d9d8d3]">
              <img :src="`/images/products/${catShots[c.id]![0]}.webp`" :alt="c.label" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition duration-700 ease-(--ease-out-soft) group-hover:scale-105 group-hover:opacity-0">
              <img :src="`/images/products/${catShots[c.id]![1]}.webp`" alt="" loading="lazy" class="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition duration-700 ease-(--ease-out-soft) group-hover:scale-100 group-hover:opacity-100">
              <span class="absolute right-4 bottom-4 grid size-11 translate-y-3 place-items-center rounded-full bg-white text-ink opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <AppIcon name="arrow" :size="18" />
              </span>
            </div>
            <h3 class="mt-5 font-head text-[21px] font-semibold transition group-hover:text-leaf">{{ c.label }}</h3>
            <p class="mt-1 text-[15px]">{{ c.text }}</p>
          </NuxtLink>
        </div>
        <div v-reveal class="mt-12">
          <NuxtLink to="/products" class="btn-dark">View the product gallery <AppIcon name="arrow" :size="18" /></NuxtLink>
        </div>
      </div>
    </section>

    <!-- sustainability band with yarn film -->
    <section class="relative isolate overflow-hidden bg-ink py-28 text-white sm:py-36">
      <video class="absolute inset-0 -z-20 h-full w-full object-cover opacity-60" autoplay muted loop playsinline preload="none" poster="/video/yarn-poster.jpg" aria-hidden="true">
        <source src="/video/yarn.mp4" type="video/mp4">
      </video>
      <div class="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      <div class="wrap grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <h2 v-split class="display text-[38px] !leading-[1] text-white sm:text-[58px] lg:text-[72px]">Certified fibre. Treated water. Safe floors.</h2>
          <p v-reveal class="lead mt-7 max-w-xl text-white/80">Organic, recycled and Better Cotton programmes, a biological effluent treatment plant, and audits from amfori BSCI, WRAP, SMETA and RSC.</p>
          <NuxtLink v-reveal to="/sustainability" class="btn-lime mt-9">Sustainability and compliance <AppIcon name="arrow" :size="18" /></NuxtLink>
        </div>
        <div v-reveal class="grid grid-cols-3 gap-px overflow-hidden rounded-2xl bg-white/15 backdrop-blur-sm">
          <div v-for="b in [{ v: String(certifications.length), l: 'Certifications and audits' }, { v: 'ETP', l: 'Biological effluent treatment on site' }, { v: '18+', l: 'Minimum age, verified' }]" :key="b.l" data-stagger class="bg-ink/60 p-5 sm:p-6">
            <p class="font-head text-[34px] font-bold leading-none text-lime sm:text-[40px]" style="font-stretch: 112%">{{ b.v }}</p>
            <p class="mt-3 text-[13.5px] leading-snug text-white/70">{{ b.l }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- certifications -->
    <section class="border-b border-line bg-white py-16">
      <div class="wrap mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <h2 v-reveal class="font-head text-[24px] font-semibold">Certified and audited by</h2>
        <NuxtLink v-reveal to="/sustainability#certifications" class="link-arrow">See all {{ certifications.length }} <AppIcon name="arrow" :size="17" /></NuxtLink>
      </div>
      <CertStrip />
    </section>

    <!-- clients -->
    <section class="bg-paper py-24 sm:py-28">
      <div class="wrap mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
        <h2 v-split class="display h-section">Brands we make for</h2>
        <p v-reveal class="max-w-lg text-[16px] lg:justify-self-end">Sportswear, fashion and family labels across Europe and North America order their knitwear from our lines.</p>
      </div>
      <ClientWall />
    </section>

    <!-- leadership teaser -->
    <section class="py-24 sm:py-28">
      <div class="wrap grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:items-center">
        <div>
          <h2 v-split class="display h-section">Led by the people who built it</h2>
          <p v-reveal class="mt-6 max-w-md">Our directors run the business day to day. Buyers work directly with the marketing and merchandising team, from the first costing to the shipment.</p>
          <NuxtLink v-reveal to="/about#leadership" class="link-arrow mt-8">Board and management <AppIcon name="arrow" :size="18" /></NuxtLink>
        </div>
        <div v-reveal class="grid grid-cols-3 gap-4 sm:gap-8">
          <div v-for="d in directors" :key="d.name" data-stagger class="group text-center">
            <div class="relative mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-full bg-paper ring-1 ring-line transition duration-500 group-hover:ring-4 group-hover:ring-lime">
              <img :src="`/images/people/${d.img}.webp`" :alt="d.name" loading="lazy" class="h-full w-full object-cover transition duration-700 group-hover:scale-105">
            </div>
            <h3 class="mt-5 font-head text-[16px] font-semibold sm:text-[19px]">{{ d.name }}</h3>
            <p class="mt-1 text-[13px] text-leaf sm:text-[14px]">{{ d.role }}</p>
          </div>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
