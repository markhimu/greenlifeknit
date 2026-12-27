<script setup lang="ts">
import { company, people, productCats } from '~/data/site'
import { contact } from '~/data/pages'

useSeoMeta({ title: () => contact.seoTitle, description: () => contact.seoDescription, ogDescription: () => contact.seoDescription })

const c = contact
const directs = computed(() => people.filter((p) => p.group === 'management' && (p.phone || p.email)))
const products = computed(() => [...productCats.map((p) => p.label), ...c.form.extraOptions])
const mapSrc = computed(() => `https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=14&output=embed`)

// The inquiry goes to the admin panel (POST {apiBase}/inquiries), which stores it and emails the team.
// Without an API (local preview) the visitor's email app opens with everything filled in.
const config = useRuntimeConfig()
const blank = () => ({ name: '', company: '', email: '', phone: '', country: '', product: '', quantity: '', message: '', website: '' })
const form = reactive(blank())
const status = ref<'idle' | 'sending' | 'sent' | 'mailto' | 'error'>('idle')
const errors = ref<Record<string, string[]>>({})

const submit = async () => {
  const base = config.public.apiBase as string
  errors.value = {}
  if (!base) {
    const body = [
      `Name: ${form.name}`, `Company: ${form.company}`, `Email: ${form.email}`, `Phone: ${form.phone}`,
      `Country: ${form.country}`, `Product: ${form.product}`, `Quantity: ${form.quantity}`, '', form.message,
    ].join('\n')
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`Inquiry from ${form.company || form.name}`)}&body=${encodeURIComponent(body)}`
    status.value = 'mailto'
    return
  }
  status.value = 'sending'
  try {
    await $fetch(`${base}/inquiries`, { method: 'POST', body: { ...form, page: '/contact' } })
    Object.assign(form, blank())
    status.value = 'sent'
  } catch (e) {
    const data = (e as { data?: { errors?: Record<string, string[]> } }).data
    errors.value = data?.errors ?? {}
    status.value = 'error'
  }
}
const err = (k: string) => errors.value[k]?.[0]
</script>

<template>
  <div>
    <PageHero :title="c.hero.title" :text="c.hero.text" :img="c.hero.image" :alt="c.hero.imageAlt" />

    <!-- offices -->
    <section class="py-20 sm:py-24">
      <div class="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article v-for="(o, i) in company.offices" :key="i" v-reveal class="min-w-0 rounded-3xl bg-paper p-8">
          <span class="grid size-12 place-items-center rounded-full bg-leaf text-white"><AppIcon name="pin" :size="22" /></span>
          <h2 class="mt-6 font-head text-[24px] font-semibold">{{ o.title }}</h2>
          <p class="mt-3 text-[16px] text-ink"><span v-for="(l, li) in o.lines" :key="li" class="block">{{ l }}</span></p>
          <div class="mt-6 space-y-2 text-[15px]">
            <a v-if="o.phone" :href="telHref(o.phone)" class="flex items-center gap-3 transition hover:text-leaf"><AppIcon name="phone" :size="17" />{{ o.phone }}</a>
            <p v-if="o.fax" class="flex items-center gap-3"><AppIcon name="fax" :size="17" />{{ o.fax }} ({{ c.faxLabel }})</p>
            <a v-if="o.email" :href="`mailto:${o.email}`" class="flex min-w-0 items-center gap-3 transition hover:text-leaf"><AppIcon name="mail" :size="17" class="shrink-0" /><span class="break-all">{{ o.email }}</span></a>
          </div>
        </article>
        <article v-if="directs.length" v-reveal="{ delay: 0.1 }" class="rounded-3xl bg-ink p-8 text-white/75 md:col-span-2 lg:col-span-1">
          <span class="grid size-12 place-items-center rounded-full bg-lime text-ink"><AppIcon name="users" :size="22" /></span>
          <h2 class="mt-6 font-head text-[24px] font-semibold text-white">{{ c.directTitle }}</h2>
          <ul class="mt-4 divide-y divide-white/10">
            <li v-for="(m, i) in directs" :key="i" class="py-4">
              <p class="font-head text-[17px] font-semibold text-white">{{ m.name }}</p>
              <p class="text-[14px]">{{ m.role }}</p>
              <a v-if="m.phone" :href="telHref(m.phone)" class="mt-1 inline-flex items-center gap-2 text-[15px] text-lime transition hover:text-white"><AppIcon name="phone" :size="15" />{{ m.phone }}</a>
              <a v-else :href="`mailto:${m.email}`" class="mt-1 inline-flex items-center gap-2 text-[15px] text-lime transition hover:text-white"><AppIcon name="mail" :size="15" />{{ m.email }}</a>
            </li>
          </ul>
        </article>
      </div>
    </section>

    <!-- form + map -->
    <section id="inquiry" class="scroll-mt-20 pb-24 sm:pb-32">
      <div class="wrap grid gap-10 lg:grid-cols-[1.25fr_1fr]">
        <div v-reveal class="rounded-3xl border border-line p-7 sm:p-10">
          <h2 v-split class="display text-[30px] sm:text-[38px]">{{ c.form.title }}</h2>
          <p class="mt-3 max-w-lg text-[15px]">{{ c.form.text }}</p>

          <form class="mt-8 grid gap-5 sm:grid-cols-2" @submit.prevent="submit">
            <div>
              <label class="label" for="f-name">{{ c.form.name }}</label>
              <input id="f-name" v-model="form.name" class="field" required maxlength="120" autocomplete="name" :aria-invalid="!!err('name')">
              <p v-if="err('name')" class="mt-1 text-[13px] text-red-700">{{ err('name') }}</p>
            </div>
            <div>
              <label class="label" for="f-company">{{ c.form.company }}</label>
              <input id="f-company" v-model="form.company" class="field" required maxlength="160" autocomplete="organization" :aria-invalid="!!err('company')">
              <p v-if="err('company')" class="mt-1 text-[13px] text-red-700">{{ err('company') }}</p>
            </div>
            <div>
              <label class="label" for="f-email">{{ c.form.email }}</label>
              <input id="f-email" v-model="form.email" type="email" class="field" required maxlength="160" autocomplete="email" :aria-invalid="!!err('email')">
              <p v-if="err('email')" class="mt-1 text-[13px] text-red-700">{{ err('email') }}</p>
            </div>
            <div>
              <label class="label" for="f-phone">{{ c.form.phone }}</label>
              <input id="f-phone" v-model="form.phone" type="tel" class="field" maxlength="40" autocomplete="tel">
            </div>
            <div>
              <label class="label" for="f-country">{{ c.form.country }}</label>
              <input id="f-country" v-model="form.country" class="field" maxlength="80" autocomplete="country-name">
            </div>
            <div>
              <label class="label" for="f-product">{{ c.form.product }}</label>
              <select id="f-product" v-model="form.product" class="field">
                <option value="">{{ c.form.productPlaceholder }}</option>
                <option v-for="p in products" :key="p">{{ p }}</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="label" for="f-qty">{{ c.form.quantity }}</label>
              <input id="f-qty" v-model="form.quantity" class="field" maxlength="80" :placeholder="c.form.quantityPlaceholder">
            </div>
            <div class="sm:col-span-2">
              <label class="label" for="f-msg">{{ c.form.message }}</label>
              <textarea id="f-msg" v-model="form.message" rows="5" class="field resize-y" required maxlength="5000" :placeholder="c.form.messagePlaceholder" :aria-invalid="!!err('message')" />
              <p v-if="err('message')" class="mt-1 text-[13px] text-red-700">{{ err('message') }}</p>
            </div>
            <!-- left empty by people; bots that fill every field are ignored by the API -->
            <div class="hidden" aria-hidden="true">
              <label for="f-website">Website</label>
              <input id="f-website" v-model="form.website" tabindex="-1" autocomplete="off">
            </div>
            <div class="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" class="btn-leaf" :disabled="status === 'sending'">
                {{ status === 'sending' ? c.form.sending : c.form.submit }} <AppIcon name="arrow" :size="18" />
              </button>
              <p v-if="status === 'sent'" class="text-[14px] text-leaf" role="status">{{ c.form.success }}</p>
              <p v-if="status === 'mailto'" class="text-[14px] text-leaf" role="status">{{ c.form.mailto }}</p>
              <p v-if="status === 'error'" class="text-[14px] text-red-700" role="alert">{{ c.form.error }}</p>
            </div>
          </form>
        </div>

        <div v-reveal="{ delay: 0.1 }" class="flex flex-col gap-6">
          <div class="relative min-h-[360px] flex-1 overflow-hidden rounded-3xl bg-paper">
            <iframe :src="mapSrc" :title="c.mapTitle" class="absolute inset-0 h-full w-full border-0 grayscale-[30%]" loading="lazy" referrerpolicy="no-referrer-when-downgrade" />
          </div>
          <a v-if="company.profilePdf" :href="company.profilePdf" target="_blank" rel="noopener" class="group flex items-center justify-between gap-4 rounded-3xl bg-leaf p-7 text-white transition hover:bg-leaf-2">
            <span>
              <span class="block font-head text-[19px] font-semibold">{{ c.profileCard.title }}</span>
              <span class="text-[14px] text-white/75">{{ c.profileCard.text }}</span>
            </span>
            <span class="grid size-12 place-items-center rounded-full bg-white/15 transition group-hover:translate-y-1 group-hover:bg-lime group-hover:text-ink"><AppIcon name="download" :size="20" /></span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
