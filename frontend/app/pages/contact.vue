<script setup lang="ts">
import { company, management, productCats } from '~/data/site'

useSeoMeta({
  title: 'Contact Us and Send an Inquiry',
  description: 'Contact Green Life Knit Composite Ltd.: head office in Uttara, Dhaka and factory in Tongabari, Ashulia, Savar. Send a knitwear inquiry or request a sample.',
})

const form = reactive({ name: '', company: '', email: '', phone: '', country: '', product: '', quantity: '', message: '' })
const sent = ref(false)

// Static site for now: the form opens the visitor's email app with everything filled in.
// When the Laravel API is ready this becomes POST /api/inquiries (see backend/README.md).
const submit = () => {
  const body = [
    `Name: ${form.name}`, `Company: ${form.company}`, `Email: ${form.email}`, `Phone: ${form.phone}`,
    `Country: ${form.country}`, `Product: ${form.product}`, `Quantity: ${form.quantity}`, '', form.message,
  ].join('\n')
  const subject = `Inquiry from ${form.company || form.name}`
  window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  sent.value = true
}

const offices = [company.headOffice, company.factory]
const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=14&output=embed`
</script>

<template>
  <div>
    <PageHero
      title="Let's talk knitwear"
      text="Send a tech pack, a reference sample or just a question. Our marketing and merchandising team will come back to you with options and a sampling plan."
      img="showroom-2"
      alt="Green Life buyer meeting room"
      crumb="Contact"
    />

    <!-- offices -->
    <section class="py-20 sm:py-24">
      <div class="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article v-for="o in offices" :key="o.title" v-reveal class="rounded-3xl bg-paper p-8">
          <span class="grid size-12 place-items-center rounded-full bg-leaf text-white"><AppIcon name="pin" :size="22" /></span>
          <h2 class="mt-6 font-head text-[24px] font-semibold">{{ o.title }}</h2>
          <p class="mt-3 text-[16px] text-ink"><span v-for="l in o.lines" :key="l" class="block">{{ l }}</span></p>
          <div class="mt-6 space-y-2 text-[15px]">
            <a :href="`tel:${o.phoneHref}`" class="flex items-center gap-3 transition hover:text-leaf"><AppIcon name="phone" :size="17" />{{ o.phone }}</a>
            <p v-if="'fax' in o" class="flex items-center gap-3"><AppIcon name="fax" :size="17" />{{ (o as typeof company.factory).fax }} (fax)</p>
            <a :href="`mailto:${o.email}`" class="flex items-center gap-3 transition hover:text-leaf"><AppIcon name="mail" :size="17" />{{ o.email }}</a>
          </div>
        </article>
        <article v-reveal="{ delay: 0.1 }" class="rounded-3xl bg-ink p-8 text-white/75 md:col-span-2 lg:col-span-1">
          <span class="grid size-12 place-items-center rounded-full bg-lime text-ink"><AppIcon name="users" :size="22" /></span>
          <h2 class="mt-6 font-head text-[24px] font-semibold text-white">Direct contacts</h2>
          <ul class="mt-4 divide-y divide-white/10">
            <li v-for="m in management" :key="m.name" class="py-4">
              <p class="font-head text-[17px] font-semibold text-white">{{ m.name }}</p>
              <p class="text-[14px]">{{ m.role }}</p>
              <a :href="`tel:${m.phoneHref}`" class="mt-1 inline-flex items-center gap-2 text-[15px] text-lime transition hover:text-white"><AppIcon name="phone" :size="15" />{{ m.phone }}</a>
            </li>
          </ul>
        </article>
      </div>
    </section>

    <!-- form + map -->
    <section id="inquiry" class="scroll-mt-20 pb-24 sm:pb-32">
      <div class="wrap grid gap-10 lg:grid-cols-[1.25fr_1fr]">
        <div v-reveal class="rounded-3xl border border-line p-7 sm:p-10">
          <h2 v-split class="display text-[30px] sm:text-[38px]">Send an inquiry</h2>
          <p class="mt-3 max-w-lg text-[15px]">Tell us what you need. Fields marked * are required.</p>

          <form class="mt-8 grid gap-5 sm:grid-cols-2" @submit.prevent="submit">
            <div>
              <label class="label" for="f-name">Your name *</label>
              <input id="f-name" v-model="form.name" class="field" required autocomplete="name">
            </div>
            <div>
              <label class="label" for="f-company">Company / brand *</label>
              <input id="f-company" v-model="form.company" class="field" required autocomplete="organization">
            </div>
            <div>
              <label class="label" for="f-email">Email *</label>
              <input id="f-email" v-model="form.email" type="email" class="field" required autocomplete="email">
            </div>
            <div>
              <label class="label" for="f-phone">Phone</label>
              <input id="f-phone" v-model="form.phone" type="tel" class="field" autocomplete="tel">
            </div>
            <div>
              <label class="label" for="f-country">Country</label>
              <input id="f-country" v-model="form.country" class="field" autocomplete="country-name">
            </div>
            <div>
              <label class="label" for="f-product">Product</label>
              <select id="f-product" v-model="form.product" class="field">
                <option value="">Choose one</option>
                <option v-for="c in productCats" :key="c.id">{{ c.label }}</option>
                <option>Knit fabric only</option>
                <option>Other</option>
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="label" for="f-qty">Order quantity (pcs per style)</label>
              <input id="f-qty" v-model="form.quantity" class="field" placeholder="e.g. 5,000">
            </div>
            <div class="sm:col-span-2">
              <label class="label" for="f-msg">Message *</label>
              <textarea id="f-msg" v-model="form.message" rows="5" class="field resize-y" required placeholder="Fabric, GSM, prints, target price, delivery window..." />
            </div>
            <div class="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" class="btn-leaf">Send inquiry <AppIcon name="arrow" :size="18" /></button>
              <p v-if="sent" class="text-[14px] text-leaf" role="status">Your email app should open with the message ready to send.</p>
            </div>
          </form>
        </div>

        <div v-reveal="{ delay: 0.1 }" class="flex flex-col gap-6">
          <div class="relative min-h-[360px] flex-1 overflow-hidden rounded-3xl bg-paper">
            <iframe :src="mapSrc" title="Map of the Green Life factory in Ashulia" class="absolute inset-0 h-full w-full border-0 grayscale-[30%]" loading="lazy" referrerpolicy="no-referrer-when-downgrade" />
          </div>
          <a :href="company.profilePdf" target="_blank" rel="noopener" class="group flex items-center justify-between gap-4 rounded-3xl bg-leaf p-7 text-white transition hover:bg-leaf-2">
            <span>
              <span class="block font-head text-[19px] font-semibold">Company profile 2026</span>
              <span class="text-[14px] text-white/75">PDF, 22 pages</span>
            </span>
            <span class="grid size-12 place-items-center rounded-full bg-white/15 transition group-hover:translate-y-1 group-hover:bg-lime group-hover:text-ink"><AppIcon name="download" :size="20" /></span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
