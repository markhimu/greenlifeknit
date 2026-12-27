<script setup lang="ts">
import { company, nav } from '~/data/site'
import { header, labels } from '~/data/pages'

const route = useRoute()
const open = ref(false)
const solid = ref(false)
const hidden = ref(false)

let last = 0
const onScroll = () => {
  const y = window.scrollY
  solid.value = y > 40
  hidden.value = y > 420 && y > last && !open.value
  last = y
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

watch(() => route.fullPath, () => { open.value = false })
watch(open, (v) => {
  if (import.meta.client) document.documentElement.style.overflow = v ? 'hidden' : ''
})

const isActive = (to: string) => (to === '/' ? route.path === '/' : route.path.startsWith(to))
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-(--ease-out-soft)"
    :class="[hidden ? '-translate-y-full' : 'translate-y-0', solid || open ? 'bg-ink/95 shadow-[0_10px_30px_-12px_rgba(0,0,0,.5)] backdrop-blur-md' : 'bg-transparent']"
  >
    <!-- utility bar -->
    <div class="hidden overflow-hidden border-b border-white/10 transition-all duration-500 lg:block" :class="solid ? 'max-h-0 border-transparent opacity-0' : 'max-h-12 opacity-100'">
      <div class="wrap flex h-10 items-center justify-between text-[13px] text-white/75">
        <div class="flex items-center gap-6">
          <a :href="telHref(company.phone)" class="flex items-center gap-2 transition hover:text-lime"><AppIcon name="phone" :size="15" />{{ company.phone }}</a>
          <a :href="`mailto:${company.email}`" class="flex items-center gap-2 transition hover:text-lime"><AppIcon name="mail" :size="15" />{{ company.email }}</a>
        </div>
        <div class="flex items-center gap-6">
          <span class="flex items-center gap-2"><AppIcon name="pin" :size="15" />{{ company.location }}</span>
          <a :href="company.profilePdf" target="_blank" rel="noopener" class="flex items-center gap-2 font-medium text-lime transition hover:text-white"><AppIcon name="download" :size="15" />{{ header.profileLabel }}</a>
        </div>
      </div>
    </div>

    <div class="wrap flex h-[76px] items-center justify-between gap-6">
      <BrandLogo :small="solid" />

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Main">
        <NuxtLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="group relative px-3.5 py-2 font-head text-[15px] font-medium transition-colors"
          :class="isActive(item.to) ? 'text-white' : 'text-white/75 hover:text-white'"
        >
          {{ item.label }}
          <span
            class="absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-left bg-lime transition-transform duration-500 ease-(--ease-out-soft)"
            :class="isActive(item.to) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'"
          />
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-3">
        <NuxtLink :to="header.inquiryLink" class="btn-lime hidden !px-5 !py-2.5 text-[14px] sm:inline-flex">{{ header.inquiryLabel }}</NuxtLink>
        <button
          type="button"
          class="grid size-11 place-items-center rounded-full border border-white/25 text-white transition hover:border-lime hover:text-lime lg:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          :aria-label="open ? labels.closeMenu : labels.openMenu"
          @click="open = !open"
        >
          <AppIcon :name="open ? 'close' : 'menu'" :size="22" />
        </button>
      </div>
    </div>

    <!-- mobile menu: teleported, because the header's translate and backdrop-filter would trap a fixed child -->
    <Teleport to="body">
    <Transition name="menu">
      <div v-if="open" id="mobile-menu" class="fixed inset-x-0 top-[76px] bottom-0 z-[49] overflow-y-auto bg-ink lg:hidden">
        <nav class="wrap flex flex-col pt-6 pb-10" aria-label="Mobile">
          <NuxtLink
            v-for="(item, i) in nav"
            :key="item.to"
            :to="item.to"
            class="menu-link flex items-center justify-between border-b border-white/10 py-4 font-head text-[26px] font-semibold"
            :class="isActive(item.to) ? 'text-lime' : 'text-white'"
            :style="{ '--i': i }"
          >
            {{ item.label }}
            <AppIcon name="arrow" :size="22" class="text-white/40" />
          </NuxtLink>
          <div class="menu-link mt-8 space-y-3 text-[15px] text-white/70" :style="{ '--i': nav.length }">
            <a :href="telHref(company.phone)" class="flex items-center gap-3"><AppIcon name="phone" :size="18" />{{ company.phone }}</a>
            <a :href="`mailto:${company.email}`" class="flex items-center gap-3"><AppIcon name="mail" :size="18" />{{ company.email }}</a>
          </div>
          <NuxtLink :to="header.inquiryLink" class="btn-lime menu-link mt-8 self-start" :style="{ '--i': nav.length + 1 }">{{ header.inquiryLabel }}</NuxtLink>
        </nav>
      </div>
    </Transition>
    </Teleport>
  </header>
</template>

<style scoped>
.menu-enter-active, .menu-leave-active { transition: opacity .35s ease, transform .5s cubic-bezier(.22,1,.36,1); }
.menu-enter-from, .menu-leave-to { opacity: 0; transform: translateY(-12px); }
.menu-enter-active .menu-link { animation: menu-in .6s cubic-bezier(.22,1,.36,1) both; animation-delay: calc(var(--i) * 50ms + 80ms); }
@keyframes menu-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
</style>
