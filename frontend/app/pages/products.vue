<script setup lang="ts">
import { productCats, products, type ProductCat } from '~/data/site'

useSeoMeta({
  title: 'Knitwear Products: Polos, T-shirts, Hoodies, Sweatshirts',
  description: 'Knit garments made by Green Life Knit Composite: polo shirts, printed T-shirts, hoodies, zip jackets and sweatshirts for men, women and kids.',
})

const route = useRoute()
const router = useRouter()
type Filter = ProductCat | 'all'
const filter = ref<Filter>((route.query.type as Filter) || 'all')
watch(() => route.query.type, (t) => { filter.value = (t as Filter) || 'all' })
const setFilter = (f: Filter) => router.replace({ query: f === 'all' ? {} : { type: f } })

const tabs = computed(() => [
  { id: 'all' as const, label: 'All', count: products.length },
  ...productCats.map((c) => ({ id: c.id, label: c.label, count: products.filter((p) => p.cat === c.id).length })),
])
const list = computed(() => (filter.value === 'all' ? products : products.filter((p) => p.cat === filter.value)))
const singular: Record<ProductCat, string> = { polo: 'Polo shirt', tee: 'T-shirt', hoodie: 'Hoodie / sweat' }
const catLabel = (c: ProductCat) => singular[c]

// lightbox
const open = ref<number | null>(null)
const show = (i: number) => { open.value = i }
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

const fabrics = ['Single jersey', 'Pique', 'Rib', 'Interlock', 'Fleece', 'French terry', 'Slub and melange', 'Organic and recycled blends']
</script>

<template>
  <div>
    <PageHero
      title="Knitwear we make"
      text="Polos, tees, hoodies, jackets and sweatshirts for men, women and kids, made from fabric we knit and dye ourselves."
      img="tshirts-folded"
      alt="Folded knit T-shirts in several colours"
      crumb="Products"
    />

    <section class="py-20 sm:py-24">
      <div class="wrap">
        <div class="grid gap-10 md:grid-cols-3">
          <article v-for="c in productCats" :key="c.id" v-reveal class="border-t-2 border-ink pt-5">
            <h2 class="font-head text-[20px] font-semibold">{{ c.label }}</h2>
            <p class="mt-2 text-[15px]">{{ c.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="pb-24 sm:pb-32">
      <div class="wrap">
        <div class="sticky top-3 z-20 -mx-2 mb-10 flex gap-2 overflow-x-auto rounded-full border border-line bg-white/90 p-1.5 shadow-sm backdrop-blur-md [scrollbar-width:none] sm:mx-0 sm:inline-flex" role="tablist" aria-label="Product type">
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
          <li v-for="(p, i) in list" :key="p.img">
            <button type="button" class="group block w-full text-left" :aria-label="`Enlarge ${catLabel(p.cat)}`" @click="show(i)">
              <div class="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#d9d8d3]">
                <img
                  :src="`/images/products/${p.img}-sm.webp`"
                  :srcset="`/images/products/${p.img}-sm.webp 380w, /images/products/${p.img}.webp 720w`"
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                  :alt="catLabel(p.cat)"
                  width="380"
                  height="471"
                  loading="lazy"
                  class="h-full w-full object-cover transition duration-700 ease-(--ease-out-soft) group-hover:scale-[1.06]"
                >
                <span class="absolute inset-0 bg-ink/0 transition duration-500 group-hover:bg-ink/15" />
                <span class="absolute right-3 bottom-3 grid size-10 scale-75 place-items-center rounded-full bg-white text-ink opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100">
                  <AppIcon name="plus" :size="18" />
                </span>
              </div>
              <p v-if="filter === 'all'" class="mt-3 text-[14px] text-mute">{{ catLabel(p.cat) }}</p>
            </button>
          </li>
        </TransitionGroup>
      </div>
    </section>

    <!-- fabrics -->
    <section class="relative isolate overflow-hidden bg-coal py-24 text-white/75">
      <div class="absolute inset-y-0 right-0 -z-10 hidden w-[44%] overflow-hidden lg:block">
        <div v-parallax="12" class="h-full w-full opacity-60"><Pic name="fabric-white" alt="" /></div>
        <div class="absolute inset-0 bg-gradient-to-r from-coal to-coal/20" />
      </div>
      <div class="wrap">
        <div class="max-w-xl">
          <h2 v-split class="display h-section text-white">Fabric from our own machines</h2>
          <p v-reveal class="lead mt-6">36 circular and 12 flat knitting machines turn out 12,000 kg of fabric a day, which is dyed and finished in the same compound before it reaches the cutting tables.</p>
          <ul v-reveal class="mt-10 flex flex-wrap gap-2.5">
            <li v-for="f in fabrics" :key="f" data-stagger class="rounded-full border border-white/20 px-4 py-2 text-[14px] text-white">{{ f }}</li>
          </ul>
        </div>
      </div>
    </section>

    <CtaBand />

    <!-- lightbox -->
    <Teleport to="body">
      <Transition name="lb">
        <div v-if="open !== null" class="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4" role="dialog" aria-modal="true" aria-label="Product photo" @click.self="close">
          <button type="button" class="absolute top-5 right-5 grid size-12 place-items-center rounded-full border border-white/25 text-white transition hover:border-lime hover:text-lime" aria-label="Close" @click="close"><AppIcon name="close" :size="22" /></button>
          <button type="button" class="absolute left-3 grid size-12 place-items-center rounded-full border border-white/25 text-white transition hover:border-lime hover:text-lime sm:left-8" aria-label="Previous" @click="step(-1)"><AppIcon name="arrow" :size="20" class="rotate-180" /></button>
          <Transition name="lbimg" mode="out-in">
            <figure :key="list[open]!.img" class="max-h-[86vh] text-center">
              <img :src="`/images/products/${list[open]!.img}.webp`" :alt="catLabel(list[open]!.cat)" class="mx-auto max-h-[80vh] w-auto rounded-xl">
              <figcaption class="mt-3 text-[14px] text-white/70">{{ catLabel(list[open]!.cat) }} &middot; {{ open + 1 }} / {{ list.length }}</figcaption>
            </figure>
          </Transition>
          <button type="button" class="absolute right-3 grid size-12 place-items-center rounded-full border border-white/25 text-white transition hover:border-lime hover:text-lime sm:right-8" aria-label="Next" @click="step(1)"><AppIcon name="arrow" :size="20" /></button>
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
