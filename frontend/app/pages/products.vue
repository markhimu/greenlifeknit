<script setup lang="ts">
import { productCats, products } from '~/data/site'
import { labels, productsPage } from '~/data/pages'

useSeoMeta({ title: () => productsPage.seoTitle, description: () => productsPage.seoDescription, ogDescription: () => productsPage.seoDescription })

const pg = productsPage
const route = useRoute()
const router = useRouter()

// filter (synced to ?type=) and "show more" paging
const STEP = 24
const valid = (t: unknown) => (typeof t === 'string' && productCats.some((c) => c.id === t) ? t : 'all')
const filter = ref(valid(route.query.type))
const limit = ref(STEP)
watch(() => route.query.type, (t) => { filter.value = valid(t); limit.value = STEP })
const setFilter = (f: string) => router.replace({ query: f === 'all' ? {} : { type: f } })

const tabs = computed(() => [
  { id: 'all', label: pg.allLabel, count: products.length },
  ...productCats.map((c) => ({ id: c.id, label: c.label, count: products.filter((p) => p.cat === c.id).length })).filter((t) => t.count),
])
const list = computed(() => (filter.value === 'all' ? products : products.filter((p) => p.cat === filter.value)))
const visible = computed(() => list.value.slice(0, limit.value))
const catName = (id: string) => productCats.find((c) => c.id === id)?.singular ?? ''
const caption = (p: (typeof products)[number]) => p.title || catName(p.cat)

// lightbox over the whole filtered list
const open = ref<number | null>(null)
const close = () => { open.value = null }
const step = (d: number) => { if (open.value !== null) open.value = (open.value + d + list.value.length) % list.value.length }
const onKey = (e: KeyboardEvent) => {
  if (open.value === null) return
  if (e.key === 'Escape') close()
  if (e.key === 'ArrowRight') step(1)
  if (e.key === 'ArrowLeft') step(-1)
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.documentElement.style.overflow = '' })
watch(open, (v) => { document.documentElement.style.overflow = v === null ? '' : 'hidden' })
const current = computed(() => (open.value === null ? null : list.value[open.value] ?? null))
</script>

<template>
  <div>
    <PageHero :title="pg.hero.title" :text="pg.hero.text" :img="pg.hero.image" :alt="pg.hero.imageAlt" />

    <section class="py-20 sm:py-24">
      <div class="wrap">
        <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <button
            v-for="c in productCats"
            :key="c.id"
            v-reveal
            type="button"
            class="group border-t-2 pt-5 text-left transition"
            :class="filter === c.id ? 'border-leaf' : 'border-ink hover:border-leaf'"
            @click="setFilter(c.id)"
          >
            <h2 class="font-head text-[20px] font-semibold transition group-hover:text-leaf">{{ c.label }}</h2>
            <p class="mt-2 text-[15px]">{{ c.text }}</p>
          </button>
        </div>
      </div>
    </section>

    <section id="gallery" class="scroll-mt-24 pb-24 sm:pb-32">
      <div class="wrap">
        <div class="sticky top-3 z-20 -mx-2 mb-10 flex gap-2 overflow-x-auto rounded-full border border-line bg-white/90 p-1.5 shadow-sm backdrop-blur-md [scrollbar-width:none] sm:mx-0 sm:inline-flex" role="tablist" aria-label="Product category">
          <button
            v-for="t in tabs"
            :key="t.id"
            type="button"
            role="tab"
            :aria-selected="filter === t.id"
            class="shrink-0 rounded-full px-5 py-2.5 font-head text-[14px] font-medium transition"
            :class="filter === t.id ? 'bg-leaf text-white' : 'text-body hover:text-ink'"
            @click="setFilter(t.id)"
          >
            {{ t.label }} <span class="ml-1 opacity-60">{{ t.count }}</span>
          </button>
        </div>

        <TransitionGroup tag="ul" name="grid" class="relative grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          <li v-for="(p, i) in visible" :key="p.img">
            <button type="button" class="group block w-full text-left" :aria-label="`${labels.enlargePhoto}: ${caption(p)}`" @click="open = i">
              <div class="relative aspect-[2/3] overflow-hidden rounded-xl bg-[#ecebe7]">
                <img
                  :src="imgSrc(p.img, true)"
                  :srcset="hasSmall(p.img) ? `${imgSrc(p.img, true)} 380w, ${imgSrc(p.img)} 760w` : undefined"
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                  :alt="caption(p)"
                  width="380"
                  height="566"
                  loading="lazy"
                  decoding="async"
                  class="h-full w-full object-cover transition duration-700 ease-(--ease-out-soft) group-hover:scale-[1.05]"
                >
                <span class="absolute inset-0 bg-ink/0 transition duration-500 group-hover:bg-ink/10" />
                <span class="absolute right-3 bottom-3 grid size-10 scale-75 place-items-center rounded-full bg-white text-ink opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100">
                  <AppIcon name="plus" :size="18" />
                </span>
              </div>
              <p v-if="filter === 'all' || p.title" class="mt-3 text-[14px] text-mute">{{ caption(p) }}</p>
            </button>
          </li>
        </TransitionGroup>

        <div v-if="visible.length < list.length" class="mt-12 flex justify-center">
          <button type="button" class="btn-dark" @click="limit += STEP">
            {{ pg.moreLabel }} <span class="opacity-60">{{ visible.length }} / {{ list.length }}</span>
          </button>
        </div>
      </div>
    </section>

    <!-- fabrics -->
    <section class="relative isolate overflow-hidden bg-coal py-24 text-white/75">
      <div class="absolute inset-y-0 right-0 -z-10 hidden w-[44%] overflow-hidden lg:block">
        <div v-parallax="12" class="h-full w-full opacity-60"><Pic :name="pg.fabrics.image" alt="" /></div>
        <div class="absolute inset-0 bg-gradient-to-r from-coal to-coal/20" />
      </div>
      <div class="wrap">
        <div class="max-w-xl">
          <h2 v-split class="display h-section text-white">{{ pg.fabrics.title }}</h2>
          <p v-reveal class="lead mt-6">{{ pg.fabrics.text }}</p>
          <ul v-reveal class="mt-10 flex flex-wrap gap-2.5">
            <li v-for="(f, i) in pg.fabrics.items" :key="i" data-stagger class="rounded-full border border-white/20 px-4 py-2 text-[14px] text-white">{{ f }}</li>
          </ul>
        </div>
      </div>
    </section>

    <CtaBand />

    <!-- lightbox -->
    <Teleport to="body">
      <Transition name="lb">
        <div v-if="current" class="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4" role="dialog" aria-modal="true" :aria-label="caption(current)" @click.self="close">
          <button type="button" class="absolute top-5 right-5 z-10 grid size-12 place-items-center rounded-full border border-white/25 text-white transition hover:border-lime hover:text-lime" :aria-label="labels.close" @click="close"><AppIcon name="close" :size="22" /></button>
          <button type="button" class="absolute left-3 z-10 grid size-12 place-items-center rounded-full border border-white/25 bg-ink/40 text-white transition hover:border-lime hover:text-lime sm:left-8" :aria-label="labels.previous" @click="step(-1)"><AppIcon name="arrow" :size="20" class="rotate-180" /></button>
          <Transition name="lbimg" mode="out-in">
            <figure :key="current.img" class="max-h-[88vh] text-center">
              <img :src="imgSrc(current.img)" :alt="caption(current)" class="mx-auto max-h-[80vh] w-auto rounded-xl">
              <figcaption class="mt-3 text-[14px] text-white/70">{{ caption(current) }} &middot; {{ open! + 1 }} / {{ list.length }}</figcaption>
            </figure>
          </Transition>
          <button type="button" class="absolute right-3 z-10 grid size-12 place-items-center rounded-full border border-white/25 bg-ink/40 text-white transition hover:border-lime hover:text-lime sm:right-8" :aria-label="labels.next" @click="step(1)"><AppIcon name="arrow" :size="20" /></button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.grid-move { transition: transform .6s cubic-bezier(.22,1,.36,1); }
.grid-enter-active { transition: opacity .5s ease, transform .6s cubic-bezier(.22,1,.36,1); }
.grid-leave-active { transition: opacity .25s ease; position: absolute; visibility: hidden; }
.grid-enter-from { opacity: 0; transform: translateY(24px) scale(.97); }
.grid-leave-to { opacity: 0; }
.lb-enter-active, .lb-leave-active { transition: opacity .3s ease; }
.lb-enter-from, .lb-leave-to { opacity: 0; }
.lbimg-enter-active, .lbimg-leave-active { transition: opacity .25s ease, transform .35s cubic-bezier(.22,1,.36,1); }
.lbimg-enter-from { opacity: 0; transform: scale(.96); }
.lbimg-leave-to { opacity: 0; }
</style>
